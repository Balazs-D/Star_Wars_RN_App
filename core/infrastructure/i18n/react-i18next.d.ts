import "i18next";
import { resources } from "./i18n";

/**
 * i18next
 *
 * Extends i18next with our app's translation schema so `t(($) => $.foo.bar)`
 * is fully typed and autocompleted from the `en` resource shape.

 */
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    enableSelector: true;
    resources: (typeof resources)["en"];
  }
}
