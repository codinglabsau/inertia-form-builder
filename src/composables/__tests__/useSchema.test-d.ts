import { describe, expectTypeOf, it } from 'vitest'
import { h, type VNode } from 'vue'
import type { ElementMap } from '../useSchema'

// The shape vue-tsc emits for a `<script setup lang="ts" generic="T">` component
declare const GenericSelect: <T extends string | number | null = string>(
  props: { options: { value: T; label: string }[]; modelValue?: T },
  ctx?: any,
  expose?: any,
  setup?: Promise<{ props: { options: { value: T; label: string }[]; modelValue?: T } }>,
) => VNode & { __ctx?: any }

const FunctionalInput = () => h('input')

describe('ElementMap', () => {
  it('accepts generic components, bare or in a config object', () => {
    expectTypeOf({ role: GenericSelect }).toExtend<ElementMap>()
    expectTypeOf({
      role: { component: GenericSelect, props: { options: [] } },
    }).toExtend<ElementMap>()
  })

  it('accepts functional components, bare or in a config object', () => {
    expectTypeOf({ name: FunctionalInput }).toExtend<ElementMap>()
    expectTypeOf({ name: { component: FunctionalInput, label: 'Name' } }).toExtend<ElementMap>()
  })
})
