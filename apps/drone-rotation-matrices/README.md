# Master Rotation Matrices

One self-contained page (`index.html`, no build step) that turns a 3D drone through yaw, pitch and roll and shows both rotation matrices. Embedded on `/projects/drone-rotation-matrices/`.

- Turns are intrinsic z-y-x. Map axes are north, east, down.
- Map to body: `R_phi R_theta R_psi`. Body to map is its transpose.
- In the project page it follows the site's light and dark button. In its own tab it uses the saved choice, or the device's setting.
- It posts `app-embed:height` so the page can size the frame.
