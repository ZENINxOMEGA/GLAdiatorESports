export interface Team {
    id: number
    name: string
    game: string
    description: string
    active: boolean
    created_at?: string
}

export interface Member {
    id: number
    name: string
    role: string
    team_id: number
    join_year: number
    grad_year?: number
    bio: string
    photo_url?: string
    social_twitter?: string
    social_twitch?: string
}

export interface Event {
    id: number
    title: string
    date: string
    time?: string
    location: string
    description: string
    link?: string | null
    results_summary?: string
    bracket_link?: string
    created_at?: string
}

export interface NewsPost {
    id: number
    title: string
    date: string
    content: string
    author: string
    image_url?: string
    category_tags?: string[]
}

export interface GalleryItem {
    id: number
    title: string
    type: 'photo' | 'video'
    url: string
    description?: string
    event_id?: number
}

export interface Sponsor {
    id: number
    name: string
    logo_url: string
    website: string
    tier: 'Gold' | 'Silver' | 'Bronze'
}