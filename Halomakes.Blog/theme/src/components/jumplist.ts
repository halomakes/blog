import throttle from 'lodash/throttle';

export class Jumplist {
    public static readonly selector: string = 'nav[jump-list]';
    private navigationPoints: NodePairing[] = [];
    private static readonly activeClass: string = 'active';

    constructor(element: HTMLElement) {
        this.registerNodes(element);
        console.log('setup');
        window.addEventListener('scroll', throttle(() => this.updatePosition(), 200, {
            leading: false,
            trailing: true
        }))
    }

    private registerNodes(element: HTMLElement): void {
        this.navigationPoints = Array.from(element.getElementsByTagName('a'))
            .map(link => ({
                navLink: link,
                heading: document.getElementById((link.attributes as any).href.value.substring(1)) as HTMLHeadingElement
            }))
            .filter(p => p.heading)
            .toReversed();
    }

    private updatePosition(): void {
        let activeFound: boolean = false;
        for (let pair of this.navigationPoints) {
            pair.navLink.classList.remove(Jumplist.activeClass);

            if (!activeFound) {
                // look through headers to find first one on-screen
                if (pair.heading.getBoundingClientRect().y <= 60) {
                    activeFound = true;
                    pair.navLink.classList.add(Jumplist.activeClass);
                }
            }

        }
    }
}

type NodePairing = {
    navLink: HTMLAnchorElement,
    heading: HTMLHeadingElement
}