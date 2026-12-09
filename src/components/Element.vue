<script setup lang="ts">
import { computed } from 'vue'
// @ts-ignore - gooey types use unresolved path aliases
import { FieldError, Label, Alert, AlertDescription, Button } from '@codinglabsau/gooey'
import { declaredProps, isFieldsetConfig } from '@/composables/useSchema'
import type { Alert as AlertType, Element, Fieldset, Form } from '@/composables/useSchema'

type EventHandler = (form: Form, name: string) => void

const props = defineProps<{
  element: Element
  form: Form
}>()

// Tracks keys we've already warned about so a mis-declared attribute logs once per
// element instance, not on every re-render (computedProps recomputes on model change).
const warnedDroppedKeys = new Set<string>()

// Recognised top-level config keys. Any other top-level key is forwarded only if
// the target component declares it as a prop — otherwise it is silently dropped.
const configKeys = new Set([
  'component',
  'value',
  'label',
  'description',
  'schema',
  'fieldset',
  'visible',
  'alert',
  'props',
  'events',
  'checked',
  'items',
])

// Parse fieldset once and reuse across models, listeners, and errorBag
const parsedFieldset = computed(() => {
  const fieldset = props.element.definition?.fieldset as Fieldset
  if (!fieldset) return null

  const fields: Array<{ key: string; formKey: string }> = []
  for (const [key, value] of Object.entries(fieldset)) {
    const formKey = isFieldsetConfig(value) && value.model ? value.model : key
    fields.push({ key, formKey })
  }
  return fields
})

// Configure component model(s)
const models = computed(() => {
  const fieldset = parsedFieldset.value
  if (fieldset) {
    const result: Record<string, any> = {}
    for (const { key, formKey } of fieldset) {
      result[formKey] = props.form[formKey]
    }
    return result
  }

  // Single model component
  return { modelValue: props.form[props.element.name] }
})

// Configure component props
const computedProps = computed(() => {
  const definition = props.element.definition
  const expectedProps = declaredProps(definition.component)
  const result: Record<string, any> = {}

  // Only add if component declares the prop — used for internal props that conflict
  // with HTML attributes (e.g. `form` is a real HTML attr on <input>)
  const addIfExpected = (key: string, value: any) => {
    if (expectedProps?.hasOwnProperty(key)) {
      result[key] = value
    }
  }

  // id — always set, falls through as HTML attribute via Vue inheritance
  result['id'] = `${props.form._prefix}-${props.element.name}`

  // Internal props — guarded because `form` is a real HTML attribute on <input>
  addIfExpected('form', props.form)
  addIfExpected('schema', definition.schema)
  addIfExpected('error', errorBag.value[0] ?? null)
  addIfExpected('description', definition.description)

  // User-specified props — always forward (HTML attrs like disabled, readonly fall through)
  if (definition.props) {
    for (const [key, value] of Object.entries(definition.props)) {
      result[key] = value
    }
  }

  // Element-level props (label, items, checked, etc.)
  for (const key of Object.keys(definition)) {
    if (
      key !== 'component' &&
      key !== 'props' &&
      key !== 'visible' &&
      key !== 'alert' &&
      key !== 'fieldset' &&
      key !== 'schema' &&
      key !== 'events' &&
      key !== 'description'
    ) {
      const val = (definition as Record<string, any>)[key]
      if (key === 'label' && (val === false || val === null || val === '')) continue

      // Dev-only: warn when a top-level key is neither a recognised config key nor a
      // declared prop of the target component — it is about to be silently dropped.
      // Native HTML attributes (e.g. `type`) belong under `props` so they fall through.
      // Guarded on `process.env.NODE_ENV` (not `import.meta.env.DEV`) so the check is
      // resolved by the CONSUMER's bundler and reaches their dev build — a Vite-only
      // `import.meta.env.DEV` is baked to `false` when this library is built and the
      // warning would be dead-code-eliminated from the published package.
      if (
        process.env.NODE_ENV !== 'production' &&
        !configKeys.has(key) &&
        !expectedProps?.hasOwnProperty(key) &&
        !warnedDroppedKeys.has(key)
      ) {
        warnedDroppedKeys.add(key)
        console.warn(
          `[inertia-form-builder] "${key}" on element "${props.element.name}" was dropped — the component doesn't declare it as a prop. Put native HTML attributes under \`props: { ${key}: '...' }\` so they fall through to the element.`,
        )
      }

      addIfExpected(key, val)
    }
  }

  // Model values — always forward
  for (const [key, value] of Object.entries(models.value)) {
    result[key] = value
  }

  return result
})

// Configure component listener(s)
const listeners = computed(() => {
  const fieldset = parsedFieldset.value
  const events = props.element.definition.events as Record<string, EventHandler> | undefined

  const createListeners = (formKey: string, modelKey: string = 'modelValue') => {
    const result: Record<string, any> = {
      [`update:${modelKey}`]: (newVal: any) => {
        props.form[formKey] = newVal
        if (events?.update) {
          events.update(props.form, formKey)
        }
      },
    }

    if (events) {
      for (const [event, handler] of Object.entries(events)) {
        if (event !== 'update') {
          result[event] = () => handler(props.form, formKey)
        }
      }
    }

    return result
  }

  if (fieldset) {
    const result: Record<string, any> = {}
    for (const { formKey } of fieldset) {
      Object.assign(result, createListeners(formKey, formKey))
    }
    return result
  }

  return createListeners(props.element.name)
})

// Calculate errors for the component
const errorBag = computed(() => {
  const fieldset = parsedFieldset.value
  if (fieldset) {
    return fieldset.map(({ formKey }) => props.form.errors[formKey]).filter((error) => error)
  }
  return [props.form.errors[props.element.name]]
})

const errors = computed(() => errorBag.value.filter(Boolean).map((error) => ({ message: error })))

const label = computed(() => {
  const value = props.element.definition.label || props.element.name
  return value.replaceAll('_id', '').replaceAll('_', ' ')
})

const isNested = computed(() => !!props.element.definition.schema)

// Components that declare a `description` prop (e.g. Section) render it themselves.
const componentRendersDescription = computed(
  () => !!declaredProps(props.element.definition.component)?.hasOwnProperty('description'),
)

// Muted helper text rendered directly under the input. Suppressed for nested
// layout elements (Grid/Section) — those have no single input to describe.
const description = computed(() => {
  if (isNested.value || componentRendersDescription.value) return null
  return props.element.definition.description || null
})

const showLabel = computed(() => {
  const labelValue = props.element.definition.label
  if (labelValue === false || labelValue === null || labelValue === '') {
    return false
  }
  if (props.element.definition.props?.type === 'hidden') {
    return false
  }
  return !isNested.value
})

const alert = computed<AlertType | null>(() => {
  if (props.element.definition.alert !== undefined) {
    const alertDef = props.element.definition.alert as AlertType
    return {
      ...alertDef,
      visible: typeof alertDef.visible === 'function' ? alertDef.visible : () => true,
    }
  }
  return null
})

// Visibility: reads the current definition's visible function on every evaluation
const visible = computed(() => {
  const fn = props.element.definition.visible
  return typeof fn === 'function' ? fn(props.form) : true
})
</script>

<template>
  <div v-if="visible">
    <Label v-if="showLabel" :for="computedProps.id as string" class="mb-1 block capitalize">
      {{ label }}
    </Label>

    <component
      :is="element.definition.component"
      :key="element.name"
      v-bind="computedProps"
      v-on="listeners"
    />

    <p
      v-if="description"
      :id="`${computedProps.id}-description`"
      class="mt-1.5 whitespace-pre-line text-sm leading-6 text-muted-foreground"
    >
      {{ description }}
    </p>

    <!-- gooey v2 Alert only types default/destructive; warning look via gooey's own warning tokens -->
    <Alert
      v-if="alert && alert.visible()"
      variant="default"
      class="mt-2 border-warning/50 text-warning dark:border-warning [&>svg]:text-warning"
    >
      <AlertDescription class="flex items-center justify-between">
        {{ alert.text }}
        <Button
          v-if="alert.actionHref && alert.actionText"
          as="a"
          :href="alert.actionHref"
          :target="alert.externalAction ? '_blank' : undefined"
          variant="outline"
          size="sm"
        >
          {{ alert.actionText }}
        </Button>
      </AlertDescription>
    </Alert>

    <FieldError
      v-if="!computedProps.hasOwnProperty('error') && errors.length > 0"
      :errors="errors"
    />
  </div>
</template>
