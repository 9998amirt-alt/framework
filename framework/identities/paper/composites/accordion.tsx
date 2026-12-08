'use client';

import type { ReactNode } from 'react';

export interface AccordionItem {
  readonly key: string;
  readonly title: string;
  readonly body: ReactNode;
}

export interface AccordionProps {
  readonly items: readonly AccordionItem[];
  readonly openKey: string | null;
  readonly onToggle: (key: string) => void;
}

/** Open one at a time: the panel that answers the question under it. */
export function Accordion({ items, openKey, onToggle }: AccordionProps) {
  return (
    <div className="accordion">
      {items.map((item) => {
        const open = item.key === openKey;

        return (
          <div key={item.key} className="accordion-item">
            <h3>
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={open}
                aria-controls={`panel-${item.key}`}
                id={`trigger-${item.key}`}
                onClick={() => onToggle(item.key)}
              >
                {item.title}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="accordion-chevron size-4"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </h3>
            {open ? (
              <div
                className="accordion-panel"
                id={`panel-${item.key}`}
                role="region"
                aria-labelledby={`trigger-${item.key}`}
              >
                {item.body}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
