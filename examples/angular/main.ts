import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { HandComponent } from "./hand.component";

void bootstrapApplication(HandComponent, { providers: [provideZonelessChangeDetection()] });
