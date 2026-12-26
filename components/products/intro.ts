/** the short introduction: the first two sentences of the presentation's description */
export const intro = (description: string) => description.match(/[^.!?]+[.!?]+/g)!.slice(0, 2).join('').trim();
