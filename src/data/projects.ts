export interface Project {
    id: number
    title: string
    description: string
    tech: string[]
    link?: string
    image?: string
}


export const projects: Project[] = [
    {
        id: 1,
        title: 'Application de Document perdu',
        description: "Une application pour declarer et retrouver les documents perdu en Cote d´Ivoire",
        tech: ['Vue 3', 'TypeScript', 'Tailwind', 'Docker', 'Ansible'],
        link: '#'
    },
    {
        id: 2,
        title: 'Site de cotisation ',
        description: 'Site responsive cameronaise dedier a digitaliser la tontine ou la reunion que nous faisons chaque dimanche et c´est toujours en cours',
        tech: ['Vue 3', 'TypeScript', 'Tailwind', 'Docker', 'Ansible'],
        link: '#'
    },
    {
        id: 3,
        title: 'Application de gestion',
        description: "Une application full-stack pour gérer des tâches et projets.",
        tech: ['Vue 3', 'TypeScript', 'Tailwind'],
        link: '#'
    },
    {
        id: 4,
        title: 'Site vitrine',
        description: 'Site responsive pour une petite entreprise.',
        tech: ['Vue', 'CSS', 'API'],
        link: '#'
    }
]