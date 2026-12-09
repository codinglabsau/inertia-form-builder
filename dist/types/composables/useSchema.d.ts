import { type InertiaForm } from '@inertiajs/vue3';
import { type Component as VueComponent, type ComputedRef, type Ref } from 'vue';
import CheckboxGroup from '../components/elements/CheckboxGroup.vue';
/** Any Vue component, including generic `<script setup generic="T">` and functional components */
type Component = VueComponent;
type RequestMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';
type Form = InertiaForm<any> & {
    _prefix: string;
};
type CheckboxesConfig = {
    checked: Array<number | string>;
    items: any[];
};
type ElementConfig<T extends Component = Component> = {
    component: T;
    value?: any;
    label?: string | false | null;
    description?: string;
    schema?: ElementMap;
    fieldset?: Fieldset;
    visible?: (form: Form) => boolean;
    alert?: Alert;
    props?: Record<string, any>;
    events?: Record<string, (form: Form, name: string) => void>;
} & (T extends typeof CheckboxGroup ? CheckboxesConfig : {});
type ElementDefinition = ElementConfig | Component;
type ElementMap = {
    [key: string]: ElementDefinition;
};
type Element = {
    name: string;
    definition: ElementConfig;
};
/** Fieldset maps component models to form fields. Values can be raw or object with model/value. */
type Fieldset = {
    [key: string]: any | {
        model?: string;
        value?: any;
    };
};
type Schema = {
    elements: ComputedRef<Element[]>;
    form: Form;
};
/** Input type for useSchema - supports static object, function, or ref */
type ElementMapInput = ElementMap | (() => ElementMap) | Ref<ElementMap>;
type Alert = {
    text: string;
    actionText?: string;
    actionHref?: string;
    externalAction?: boolean;
    visible?: Function;
};
/** The props a component declares, whichever way it was defined */
export declare const declaredProps: (component: Component) => Record<string, unknown> | undefined;
/** A `{ model?, value? }` config object, as opposed to a raw value such as an array or plain object */
export declare const isFieldsetConfig: (value: any) => value is {
    model?: string;
    value?: any;
};
export declare const mapElements: (elements: ElementMap) => Element[];
/**
 * Creates a reactive form schema from element definitions.
 *
 * @example
 * // Standard
 * useSchema({ name: Input })
 *
 * // Function (reactive)
 * useSchema(() => ({ name: Input }))
 *
 * // Precognition — uses Inertia's built-in precognitive form helper
 * useSchema('post', '/users', { name: Input })
 */
export default function useSchema(methodOrElements?: RequestMethod | ElementMapInput, urlOrNothing?: string, elementsInput?: ElementMapInput): Schema;
export type { Schema, ElementMap, Element, Fieldset, Form, Alert, ElementMapInput };
