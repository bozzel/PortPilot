# Frequently asked questions

[Back to PortPilot](../README.md) · [Quick start](quick-start.md)

### Does PortPilot change my xLights files?

PortPilot reads the layout and network XML files and saves its plans separately. Apply the final assignments in xLights yourself.

### Which XML file should I choose?

Use `xlights_networks.xml` for controllers and `xlights_rgbeffects.xml` for the layout and props. Both are normally in your xLights show folder. If PortPilot opens a file picker, select the file named in its title.

### What does a green port mean?

PortPilot checks your personal pixel thresholds, the controller data limit at the selected frame rate, and the port current limit. It also flags wiring or voltage mismatches where it can detect them. Check your hardware ratings, pixel type and power injection before wiring.

### Why does the wattage show an estimate?

PortPilot uses the pixel profile and port brightness to estimate load. Optional per-port gamma applies a brightness-before-gamma model. Check how your controller applies those settings and compare the estimate with your hardware specification or measurements. Fixed-wattage props use their existing brightness calculation.

### Can PortPilot import my smart receiver assignments?

PortPilot can match supported Falcon F16V4/V5 receiver ports against the receiver chains you have configured. Review any unmatched ports in the imported assignment and check the receiver chain under **Hardware Setup**.

### Does adding a power-injection cable change the estimated load?

Site Plan shows the route from the supply or enclosure to the prop. The current split across injection feeds is still unknown in PortPilot 2.0.

### Does it check for updates on startup?

Yes. The Windows app checks shortly after opening and shows a banner when a newer stable release is available. You can also choose **Help → Check for updates**. The portable build opens the release page for a manual download.

### Can I use it on a Mac?

The stable downloads are for Windows. A separate macOS beta is in preparation for Apple Silicon and Intel. The Windows download link continues to point to the stable release.

### How do I report a problem?

[Open a bug report](https://github.com/bozzel/PortPilot/issues/new?template=bug.yml) with your version, platform and the steps that reproduce the error. Issues are public, so use a small anonymized example if the report needs a show file.
