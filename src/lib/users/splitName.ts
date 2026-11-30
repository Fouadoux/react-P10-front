/**
 * The backend stores ONE `name` ("Amélie Dupont"), but the "Mon compte" mockup has two fields (Prénom / Nom).
 * This file converts the backend's shape into the form's shape.
 */

import { isBlank } from '@/lib/forms/isBlank';

/** The two fields of the "Mon compte" form. */
export type NameParts = {
    /** Value of the "Prénom" field: the first word of the name. */
    firstName: string
    /** Value of the "Nom" field: every word after the first one. */
    lastName: string
}

/**
 * Splits the backend's single `name` into the "Prénom" and "Nom" fields: the first word is the first name,
 * the rest is the last name. Extra spaces are ignored.
 *
 * @param name the user's name, or null when the user has none
 * @returns    the two parts ('' for each part that is missing)
 *
 * @example
 * splitName('Amélie Dupont')         // { firstName: 'Amélie', lastName: 'Dupont' }
 * splitName('  Jean  Paul  Martin ') // { firstName: 'Jean', lastName: 'Paul Martin' }
 * splitName('Amélie')                // { firstName: 'Amélie', lastName: '' }
 * splitName(null)                    // { firstName: '', lastName: '' }
 */
export const splitName = (name:string | null): NameParts => {
    if (name === null || isBlank(name)) {
        return {firstName: '', lastName: ''}}

    const [firstName, ...rest] = name.trim().split(/\s+/);
    const lastName = rest.join(" ");

    return {firstName, lastName};
}
