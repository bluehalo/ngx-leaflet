import { EventEmitter, NgZone } from '@angular/core';

export class LeafletUtil {

    static mapToArray<T>(map: { [ key: string ]: T }): T[] {
        const toReturn: T[] = [];

        for (const k in map) {
            if (map.hasOwnProperty(k)) {
                toReturn.push(map[k]);
            }
        }

        return toReturn;
    }

    static handleEvent<T>(zone: NgZone, eventEmitter: EventEmitter<T>, event: T) {

        // Don't want to emit if there are no observers. Subject.observed replaces the deprecated
        // observers array, but doesn't exist in RxJS 6 (still supported by Angular), so fall back to it.
        const observed = eventEmitter.observed ?? (0 < eventEmitter.observers.length);

        if (observed) {
            zone.run(() => {
                eventEmitter.emit(event);
            });
        }

    }
}
