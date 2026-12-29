import React from 'react';

export default function ServiceDiagram({ service }) {
  return <figure className="service-diagram" aria-label={service.title + ' delivery process'}>
    <figcaption>
      <span className="eyebrow">Delivery process</span>
      <strong>{service.title}</strong>
    </figcaption>
    <ol>
      {service.steps.map((step, index) => <li key={step}>
        <span className="diagram-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <span>{step}</span>
      </li>)}
    </ol>
  </figure>;
}
