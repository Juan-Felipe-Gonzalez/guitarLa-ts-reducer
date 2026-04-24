// Types

    // export interface Guitar {
    //     id: number
    //     name: string
    //     image: string
    //     description: string 
    //     price: number
    // }

    export type Guitar = {
        id: number
        name: string
        image: string
        description: string 
        price: number
    }

// Inheritance of Guitar

    // export type CartItem = Guitar & {
    //     quantity: number
    // }

    export interface CartItem extends Guitar {
        quantity: number
    }

// Utility Types

    // We choose which attributes want to extend to CartItem2
    export type CartItem2 = Pick<Guitar, 'id' | 'name' | 'price' > & {
        quantity: number
    }

    // We choose which attributes want to omit
    export type CartItem3 = Omit<Guitar, 'id'>

// Lookup

    // Change the type of id if we change the type in the original object (Piano)
    export type PianoID = Guitar['id']