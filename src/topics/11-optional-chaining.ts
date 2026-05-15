export interface Passenger {
    name: string;
    children?: string[];
}

const passenger1: Passenger = {
    name: 'Ricardo',
}

const passenger2: Passenger = {
    name: 'Fernando',
    children: ['Nancy', 'Jazmin'],
}

const returnChildrenNumber = (passenger: Passenger): number => {
    // const howManyChildren = passenger.children?.length || 0;
    const howManyChildren = passenger.children!.length;

    console.log(passenger.name, howManyChildren);

    return howManyChildren;
}

returnChildrenNumber(passenger1);