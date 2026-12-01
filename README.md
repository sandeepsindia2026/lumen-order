# Lumen Logistics: Operating Standards and Examples

This repository contains small software examples for logistics order statuses,
number addition, and date conversion. The standards below are a baseline for
consistent order and shipment handling; they are not a substitute for approved
company procedures, customer contracts, or applicable laws and regulations.
Operations owners must review and adapt them for each location and service.

## Logistics operating rules

1. **Record complete orders.** Assign each order a unique ID and capture the
   shipper, recipient, contact details, service level, goods description,
   quantity, handling needs, and delivery address before processing.
2. **Protect shipment identity and traceability.** Keep the order ID on
   handling and transport records. Record each custody transfer, scan, and
   status change with its time and responsible party.
3. **Handle goods safely.** Follow the item's documented handling,
   segregation, packaging, and storage requirements. Stop and escalate when
   packaging is damaged, goods appear unsafe, or required information is
   missing. Only trained and authorized personnel may perform regulated or
   specialized handling.
4. **Verify before dispatch.** Match picked goods and quantities to the order;
   check packaging, labels, address, service level, and required documents.
   Record the handoff to the carrier before marking an order as shipped.
5. **Use controlled status changes.** Use the statuses `Pending`,
   `Processing`, `Shipped`, `Delivered`, and `Cancelled` consistently:
   - `Pending`: accepted and awaiting fulfilment.
   - `Processing`: being prepared or packed.
   - `Shipped`: handed to the carrier with dispatch recorded.
   - `Delivered`: delivery evidence has been recorded and checked.
   - `Cancelled`: stopped before carrier handoff; retain the reason and audit
     history. After handoff, manage the request as a shipment exception or
     return rather than erasing shipment history.
6. **Close delivery with evidence.** Record proof of delivery or the
   applicable delivery outcome, including exceptions such as refused, delayed,
   or inaccessible deliveries.
7. **Escalate exceptions.** Keep the order traceable, record the issue and
   actions taken, notify the responsible operations contact, and communicate
   material delays or damage through the approved customer channel.
8. **Protect operational data.** Give access only to people who need it for
   their role. Use approved systems for customer and shipment data, and retain
   records according to the applicable retention policy.
9. **Follow local requirements.** Check current jurisdiction-specific
   transport, workplace safety, customs, privacy, and goods-handling
   requirements. Do not treat this example repository as evidence of
   certification or regulatory compliance.

## Logistics process flow

```mermaid
flowchart TD
    A[Receive order] --> B{Required details complete?}
    B -- No --> C[Request missing details]
    C --> B
    B -- Yes --> D[Validate order and handling needs]
    D --> E[Pick, verify, pack, and label]
    E --> F{Dispatch checks pass?}
    F -- No --> G[Hold and resolve exception]
    G --> E
    F -- Yes --> H[Record carrier handoff]
    H --> I[Track shipment]
    I --> J{Delivery confirmed?}
    J -- Yes --> K[Record delivery evidence and close]
    J -- No --> L[Record exception and escalate]
    L --> I
```

## System block diagram

```text
+-------------------+     +-------------------------+
| Shipper / Customer| --> | Order Management        |
+-------------------+     | booking, validation     |
                          +------------+------------+
                                       |
                                       v
                          +-------------------------+
                          | Warehouse Operations    |
                          | receive, pick, pack     |
                          +------------+------------+
                                       |
                                       v
                          +-------------------------+
                          | Transport Operations    |
                          | dispatch, tracking      |
                          +------------+------------+
                                       |
                                       v
                          +-------------------------+
                          | Carrier / Delivery      |
                          | proof, exceptions       |
                          +------------+------------+
                                       |
                                       v
                          +-------------------------+
                          | Recipient               |
                          +-------------------------+

       Safety, traceability, access control, and audit records
                  apply across every operating block.
```

## Logical system wiring diagram

This is a conceptual view of information and event connections between
logistics systems, not an electrical wiring or installation plan.

```mermaid
flowchart LR
    C[Shipper / Customer] -->|Order details| OMS[Order Management]
    OMS -->|Pick request and item details| WMS[Warehouse Operations]
    WMS -->|Packed shipment and dispatch data| TMS[Transport Management]
    TMS -->|Manifest and tracking request| CR[Carrier]
    CR -->|Tracking events and delivery evidence| TMS
    TMS -->|Shipment status and exceptions| OMS
    OMS -->|Order updates| C
    CR -->|Shipment| R[Recipient]
    R -->|Delivery outcome| CR
```

## Example programs

Run these commands from the repository root.

### TypeScript

Requires Node.js and npm. `npx` downloads `tsx` when needed.

```powershell
npx --yes tsx .\scratch.ts
npx --yes tsx .\order_status.ts
```

`scratch.ts` prompts for two numbers and prints their sum. `order_status.ts`
prints five sample orders covering pending, processing, shipped, delivered,
and cancelled statuses.

### Python

Requires Python 3.

```powershell
python .\scratch.py
python .\date_coversion.py
```
