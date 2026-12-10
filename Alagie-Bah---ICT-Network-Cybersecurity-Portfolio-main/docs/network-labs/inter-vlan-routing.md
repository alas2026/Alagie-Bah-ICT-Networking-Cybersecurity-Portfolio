# Cisco Packet Tracer: Inter-VLAN Routing Labs

This portfolio note records two Packet Tracer activity files supplied for the Networking & Cybersecurity Lab.

## Activities received

1. **4.2.7 — Configure Router-on-a-Stick Inter-VLAN Routing**
   - File: `4.2.7-packet-tracer---configure-router-on-a-stick-inter-vlan-routing.pka`
   - Topic: Inter-VLAN routing through router subinterfaces and an 802.1Q trunk.
   - Concepts: VLAN membership, trunk configuration, router subinterfaces, dot1Q VLAN tagging, gateway addressing, and connectivity testing.

2. **4.3.8 — Configure Layer 3 Switching and Inter-VLAN Routing**
   - File: `4.3.8-packet-tracer---configure-layer-3-switching-and-inter-vlan-routing.pka`
   - Topic: Inter-VLAN routing using a multilayer (Layer 3) switch.
   - Concepts: VLANs, switch virtual interfaces (SVIs), gateway addressing, enabling IP routing, routed interfaces where applicable, and connectivity testing.

## Technical comparison

| Area | Router-on-a-Stick | Layer 3 Switching |
|---|---|---|
| Routing device | External router | Multilayer switch |
| VLAN gateways | Router subinterfaces | Switch virtual interfaces (SVIs) |
| VLAN link | 802.1Q trunk to router | VLANs terminate on the Layer 3 switch |
| Routing function | Router performs inter-VLAN routing | Switch performs Layer 3 routing |
| Learning focus | Subinterfaces and trunk tagging | SVIs and Layer 3 switching |

## Learning outcomes

These activities provide a basis for explaining two common campus-LAN inter-VLAN routing designs, identifying where default gateways reside, and understanding how VLAN traffic is routed between separate broadcast domains.

## Evidence and verification status

The original `.pka` files were received, but their internal Packet Tracer activity state could not be inspected by the repository tooling. This document records the topics identified by the filenames and associated networking concepts; it does **not** claim that specific addressing, configurations, pings, or assessment scores were verified.

Before publishing detailed results, open each activity in Cisco Packet Tracer and capture:
- The completed topology.
- VLAN and trunk configuration.
- Router subinterface or Layer 3 SVI configuration.
- Successful end-to-end tests between hosts in different VLANs.
- Any Packet Tracer assessment/completion result.

Replace all placeholders in the portfolio's reference CLI examples with the exact values from the completed activity.

## Tools

- Cisco Packet Tracer
- Cisco IOS command-line interface
- VLANs and IEEE 802.1Q trunking
- Inter-VLAN routing
