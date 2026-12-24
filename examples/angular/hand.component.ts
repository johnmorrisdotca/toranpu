import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/toranpu/element/define";

@Component({
  selector: "app-hand",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<toranpu-hand
    [attr.cards]="hand['cards']"
    [attr.size]="hand['size']"
    [attr.lang]="hand['lang']"
  ></toranpu-hand>`,
})
export class HandComponent {
  hand = {
    cards: "AS KH QD JC TS",
    size: "medium",
    lang: "en",
  };
}
