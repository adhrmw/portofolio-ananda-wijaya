import { error } from '@sveltejs/kit';
import { workCases } from '$lib/data/works';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
    const work = workCases.find((w) => w.slug === params.slug);

    if (!work) {
        throw error(404, 'Work case not found');
    }

    return {
        work
    };
};
