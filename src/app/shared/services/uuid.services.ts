import { Injectable } from "@angular/core";

@Injectable({
    providedIn : 'root'
})

export class UuidServices{
    Uuid(): string{
        return Date.now().toString()
    }
}