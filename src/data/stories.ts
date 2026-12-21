import { validateStory, type Story } from '../lib/stories'

/** Empty until you hold written permission from each guest. Never add invented quotes or names. */
export const stories: Story[] = []

export const visibleStories = () => stories.filter((s) => validateStory(s).length === 0)
