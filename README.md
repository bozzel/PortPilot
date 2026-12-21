# <img src="windows/build/icon.png" width="48" height="48" alt=""> PortPilot

**Plan the wiring for your xLights show.** Place props and hardware on a photo of your display, assign pixel ports, check power loads, and export a plan you can use while wiring.

**[Download for Windows][download]** · [Quick start](docs/quick-start.md) · [Examples](docs/examples.md) · [FAQ](docs/faq.md) · [Report a bug][bugs]

> **Early preview.** PortPilot is still in its early stages. More planning tools and workflow improvements are on the way. If something behaves differently from what you expect, a short bug report with steps to reproduce it is a big help.

![Port Assignment with the Drag handle for Left arch 1 and empty controller port 4 outlined](docs/port-assignment.png)

*Drag **Left arch 1** from the Props list onto port **4** of the front controller. The cyan outlines show where to pick up and drop the prop.*

## From xLights layout to wiring plan

1. **Import your show.** Choose the xLights show folder. PortPilot reads controllers from `xlights_networks.xml` and props from `xlights_rgbeffects.xml`.
2. **Describe your hardware.** Set up your controllers, receivers and power supplies, and assign pixel types or fixed power values to your props.
3. **Assign and review.** Drag props to ports or generate a proposal. Review pixel, current and power supply warnings against your hardware.
4. **Export your plan.** Take an Excel or PDF report to the display, or save the wiring diagram as a PNG. Apply the port assignments in xLights yourself.

PortPilot reads your show files as input. Your planning work stays in PortPilot.

## Site Plan in PortPilot 2.0

Use **Site Plan** to place controller and receiver enclosures, props, and external power supplies on a photo or sketch. Open an enclosure on the map to inspect its controller and supplies. Draw data and power routes and enter measured cable lengths or estimate them from the canvas width.

![Site Plan over a house photo with the main controller enclosure open](docs/site-plan.png)

*Example layout. [House photo from Pexels](https://www.pexels.com/photo/american-suburban-family-house-4469133/).*

Set gamma per pixel port under **Port Assignment** when your brightness setting is applied before gamma. PortPilot uses that setting in its current and power estimates and includes it in Excel and PDF exports.

## Interactive wiring diagram

Follow data and power cables from controllers to smart receivers, power supplies and the props on each port. Drag a prop directly to a pixel port, or select the prop and then the port.

![PortPilot wiring diagram with two controllers, three smart receivers, power supplies and assigned props](docs/wiring-diagram.png)

*The cyan outline on receiver #3 points to port 17A. PortPilot shows a red dot and a red current reading of 5.4 A against the configured 5 A limit. The other outlines mark the image export and the power supply warnings.*

### Take the plan outside

Print the **PDF** or open it on a tablet to check which prop goes on which port while connecting the display. Use **Excel** for a sortable copy of the assignment, or choose **Wiring Diagram → Save as image** for a visual reference showing the data and power connections.

## Get PortPilot

Download from [the latest stable release][download].

| Download | Use it when |
| --- | --- |
| `PortPilot-Setup-x.y.z.exe` | You want a regular Windows installation and in-app updates. |
| `PortPilot-x.y.z-portable.exe` | You want to run PortPilot without installing it. Updates open the release page. |

Choose **English** or **Nederlands** and set the appearance under **Settings → Theme**. The Windows downloads are currently unsigned. The macOS edition is being prepared as a separate beta.

## Help improve PortPilot

- [Browse existing issues][issues] to see whether a problem is already reported.
- [Report a bug][bugs] with your PortPilot version, steps, expected result and actual result. A screenshot or small anonymized example helps.
- [Suggest a feature][ideas] by describing what you’re trying to do in your show and where the current workflow gets in the way.
- [See what’s planned][roadmap] for upcoming improvements.

## Project information

[v2 source code](https://github.com/bozzel/PortPilot/tree/v2) · [v2 changelog](https://github.com/bozzel/PortPilot/blob/v2/CHANGELOG.md) · [v2 build guide (Dutch)](https://github.com/bozzel/PortPilot/blob/v2/LEESMIJ.md) · [GPL-3.0 license](LICENSE)

[download]: https://github.com/bozzel/PortPilot/releases/latest
[issues]: https://github.com/bozzel/PortPilot/issues
[bugs]: https://github.com/bozzel/PortPilot/issues/new?template=bug.yml
[ideas]: https://github.com/bozzel/PortPilot/issues/new?template=feature.yml
[roadmap]: https://github.com/bozzel/PortPilot/issues?q=is%3Aissue+is%3Aopen+label%3APlanned
