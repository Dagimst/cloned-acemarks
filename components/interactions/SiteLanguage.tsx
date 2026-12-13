"use client";

import { useEffect } from "react";
import { translateAmharic } from "@/lib/i18n/amharic";

const LANGUAGE_KEY = "acemarks-site-language";
const LANGUAGE_CHANGE_EVENT = "acemarks-site-language-change";
type Locale = "en" | "am";

function readLocale(): Locale {
  return window.localStorage.getItem(LANGUAGE_KEY) === "am" ? "am" : "en";
}

export default function SiteLanguage() {
  useEffect(() => {
    let locale = readLocale();
    const textSources = new Map<Text, { original: string; lastApplied: string }>();
    const attributeSources = new Map<Element, Map<string, { original: string; lastApplied: string }>>();
    let observer: MutationObserver;

    function translateDom() {
      observer.disconnect();
      document.documentElement.lang = locale;
      document.documentElement.dir = "ltr";

      const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        const textNode = node as Text;
        const parentTag = textNode.parentElement?.tagName;
        if (parentTag !== "SCRIPT" && parentTag !== "STYLE" && parentTag !== "NOSCRIPT") {
          let source = textSources.get(textNode);
          if (!source) {
            source = { original: textNode.data, lastApplied: textNode.data };
            textSources.set(textNode, source);
          } else if (textNode.data !== source.lastApplied) {
            source.original = textNode.data;
          }

          const translated =
            locale === "am" ? translateAmharic(source.original) : source.original;
          if (textNode.data !== translated) textNode.data = translated;
          source.lastApplied = translated;
        }
        node = walker.nextNode();
      }

      for (const element of document.querySelectorAll<HTMLElement>(
        "[placeholder], [aria-label], [title], [alt]",
      )) {
        for (const attribute of ["placeholder", "aria-label", "title", "alt"]) {
          const value = element.getAttribute(attribute);
          if (value === null) continue;

          let sources = attributeSources.get(element);
          if (!sources) {
            sources = new Map();
            attributeSources.set(element, sources);
          }
          let source = sources.get(attribute);
          if (!source) {
            source = { original: value, lastApplied: value };
            sources.set(attribute, source);
          } else if (value !== source.lastApplied) {
            source.original = value;
          }

          const translated =
            locale === "am" ? translateAmharic(source.original) : source.original;
          if (value !== translated) element.setAttribute(attribute, translated);
          source.lastApplied = translated;
        }
      }

      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["alt", "aria-label", "placeholder", "title"],
        characterData: true,
        childList: true,
        subtree: true,
      });
    }

    observer = new MutationObserver(() => translateDom());
    translateDom();

    const updateLocale = () => {
      locale = readLocale();
      translateDom();
    };
    window.addEventListener(LANGUAGE_CHANGE_EVENT, updateLocale);
    return () => {
      observer.disconnect();
      window.removeEventListener(LANGUAGE_CHANGE_EVENT, updateLocale);
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      for (const [textNode, source] of textSources) textNode.data = source.original;
      for (const [element, sources] of attributeSources) {
        for (const [attribute, source] of sources) {
          element.setAttribute(attribute, source.original);
        }
      }
    };
  }, []);

  return null;
}

export { LANGUAGE_CHANGE_EVENT, LANGUAGE_KEY, type Locale };
