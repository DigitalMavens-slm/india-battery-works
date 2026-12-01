# Image sources

All photographic imagery on this site is sourced from **Unsplash** under the
[Unsplash License](https://unsplash.com/license) (free to use for commercial and
non-commercial purposes; no attribution required). Only photos marked as free
on Unsplash were used — **no Unsplash+ / paid images** are included.

Images are downloaded and stored locally under `assets/img/`. The site never
hotlinks Unsplash, so it has no runtime dependency on Unsplash servers.

Re-download the complete image set with:

```bash
node tools/download-unsplash-images.js
```

The downloader requests fixed-size crops from the Unsplash image CDN
(`images.unsplash.com`) and writes them to the exact filenames referenced by
the HTML and CSS. Re-running it is safe and overwrites the same files.

> Note: several legacy filenames (for example `hero-exide.jpg` or
> `exide-inverter-range.jpg`) are kept for compatibility with existing CSS and
> page markup. The files themselves are now representative Unsplash photos,
> not brand-supplied product shots. Brand **logos** in `assets/img/brands/`
> remain unchanged; the client has confirmed rights to use those marks.

## Unsplash photo index

| Key | Unsplash photo | Subject |
| --- | --- | --- |
| `generatorInverters` | `photo-1780445392484-38a4852a1fd8` | Generator and wall-mounted power inverters |
| `solarStorage` | `photo-1780445392417-68b9dccc45f2` | Wall-mounted solar power / energy storage |
| `chargers` | `photo-1662601286465-ce2cebef31ce` | White electronic adapters and chargers |
| `batteryPliers` | `photo-1676337167752-2062c6ca7366` | Battery with pliers on a workbench |
| `carBatteryWires` | `photo-1765211003026-f7666ea3a948` | Car battery with jumper cables |
| `carBatteryAlt` | `photo-1677230017860-a8cc67785f0a` | Automotive battery and cables |
| `evEngine` | `photo-1767990495521-95cceb571125` | Electric car engine / battery components |
| `solarMono` | `photo-1613665813446-82a78c468a1d` | Solar panels in black and white |
| `solarRooftop` | `photo-1780445392792-556e5609c5ab` | Solar panels on a tiled residential roof |
| `houseSolar` | `photo-1730807908064-c087959dd52c` | House with rooftop solar panels |
| `electricianPanel` | `photo-1660330589693-99889d60181e` | Electrician working on a panel |
| `electricianTest` | `photo-1758101755915-462eddc23f57` | Electrician testing an electrical panel |
| `solarSky` | `photo-1589276534126-adef63a95e05` | Solar panels under a blue sky |
| `bikeCharging` | `photo-1646752999955-e7c82332d76e` | Electric bike being charged |
| `evChargingCar` | `photo-1744209177936-df83888f76a7` | Electric car charging |
| `batteryRows` | `photo-1742899273038-67ff67477663` | Rows of batteries with red / blue terminals |
| `serverRacks` | `photo-1506399558188-acca6f8cbf41` | Server racks in a data centre |
| `garageCar` | `photo-1681956961107-b0ba4261dbd4` | Car being worked on in a garage |
| `solarDesert` | `photo-1677273459827-e212995b079d` | Solar farm in a desert landscape |
| `solarAerial` | `photo-1770936994282-8811fb7129ac` | Aerial view of solar panel rows |
| `eScooter` | `photo-1640835527860-fddcfd8a2800` | Electric scooter parked outdoors |
| `batteryPile` | `photo-1681369226958-0575210262ba` | Pile of batteries on a table |
| `carBatteryClose` | `photo-1658152764378-a22d6676f938` | Close-up of a car battery |
| `evChargerOutdoor` | `photo-1752830132482-def8649b6432` | EV charger connected outdoors |
| `solarInstaller` | `photo-1660330590022-9f4ff56b63f6` | Technician working on a solar installation |

## Where the photos are used

- **Hero / editorial:** `hero-exide.jpg`, `power-range.jpg`,
  `power-range-card.jpg`, `brand-authorised.jpg`
- **Product cards and home category tiles:** `products/*` plus the shared
  `gallery/exide-inverter-range.jpg`, `gallery/waaree-solar.webp` and
  `gallery/battery-charger.jpg`
- **Gallery:** `gallery/*` (including the added solar-farm, aerial, EV-charging,
  electrician, EV-engine, garage-service and solar-installer images)

The exact destination, crop size and photo key for every local file is listed
in the `files` array at the top of `tools/download-unsplash-images.js`.

## Other assets

- `logo.svg`, `logo-light.svg` — original IBW marks created for this project.
- `brands/` — brand logos from the reference site; the client has confirmed
  rights to use them.
- `*.svg` (hero, product and gallery illustrations) — original project
  fallbacks, retained for reference but not used by the live pages.
