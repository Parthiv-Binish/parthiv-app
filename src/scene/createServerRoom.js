import * as THREE from 'three';

const clamp01 = (value) => Math.min(1, Math.max(0, value));

function material(color, roughness = 0.82, metalness = 0.18) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function addRack(scene, x, z, facing) {
  const rack = new THREE.Group();
  rack.position.set(x, 0, z);
  scene.add(rack);

  const shell = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 3.15, 1.05),
    material(0x171918, 0.68, 0.42)
  );
  shell.position.y = 1.58;
  rack.add(shell);

  const frontX = facing === 'right' ? 0.625 : -0.625;
  const front = new THREE.Group();
  front.position.set(frontX, 1.58, 0);
  front.rotation.y = facing === 'right' ? Math.PI / 2 : -Math.PI / 2;
  rack.add(front);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 2.78),
    material(0x202321, 0.72, 0.28)
  );
  front.add(face);

  const railMat = material(0x454944, 0.52, 0.62);
  [-0.46, 0.46].forEach((xPos) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.035, 2.82, 0.045), railMat);
    rail.position.set(xPos, 0, 0.025);
    front.add(rail);
  });

  for (let row = 0; row < 8; row += 1) {
    const y = -1.12 + row * 0.32;
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 0.19, 0.045),
      material(row % 2 === 0 ? 0x303532 : 0x272c29, 0.76, 0.3)
    );
    panel.position.set(0, y, 0.035);
    front.add(panel);

    for (let led = 0; led < 5; led += 1) {
      const ledMaterial = new THREE.MeshBasicMaterial({
        color: led === 0 && row % 3 === 0 ? 0xff6a2b : 0x657a70
      });
      const light = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.012), ledMaterial);
      light.position.set(-0.32 + led * 0.12, y, 0.064);
      front.add(light);
    }
  }

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.045, 1.08), railMat);
  top.position.y = 3.17;
  rack.add(top);

  return rack;
}

export function createServerRoom(canvas) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d100f);
  scene.fog = new THREE.FogExp2(0x0d100f, 0.035);

  const camera = new THREE.PerspectiveCamera(49, 1, 0.1, 60);
  const cameraPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.62, 8.2),
    new THREE.Vector3(0.06, 1.61, 5.2),
    new THREE.Vector3(-0.08, 1.58, 1.8),
    new THREE.Vector3(0.08, 1.57, -1.8),
    new THREE.Vector3(0.16, 1.58, -5.2),
    new THREE.Vector3(0.05, 1.62, -8.4)
  ]);

  const ambient = new THREE.HemisphereLight(0x82908c, 0x151715, 1.15);
  scene.add(ambient);

  const ceilingLight = new THREE.DirectionalLight(0xc4d0ca, 1.25);
  ceilingLight.position.set(-1.5, 7, 2);
  scene.add(ceilingLight);

  const orangePractical = new THREE.PointLight(0xff5726, 4.2, 8, 2);
  orangePractical.position.set(0.2, 0.35, 1.8);
  scene.add(orangePractical);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 38),
    material(0x202321, 0.92, 0.12)
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.035;
  scene.add(floor);

  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 38),
    material(0x111513, 0.96, 0.04)
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 4.15, -1);
  scene.add(ceiling);

  const sideWallMaterial = material(0x141816, 0.9, 0.08);
  [-4.2, 4.2].forEach((x) => {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(38, 4.2), sideWallMaterial);
    wall.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
    wall.position.set(x, 2.05, -1);
    scene.add(wall);
  });

  for (let i = 0; i < 6; i += 1) {
    const z = 7 - i * 3.15;
    addRack(scene, -2.45, z, 'right');
    addRack(scene, 2.45, z, 'left');
  }

  const cableCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, 0.075, 8.8),
    new THREE.Vector3(-0.46, 0.085, 6.4),
    new THREE.Vector3(-0.2, 0.095, 3.6),
    new THREE.Vector3(0.38, 0.105, 1.0),
    new THREE.Vector3(0.16, 0.12, -1.8),
    new THREE.Vector3(0.56, 0.14, -4.8),
    new THREE.Vector3(0.1, 0.16, -8.9)
  ]);
  const cable = new THREE.Mesh(
    new THREE.TubeGeometry(cableCurve, 180, 0.035, 8, false),
    new THREE.MeshStandardMaterial({
      color: 0xff5726,
      emissive: 0x9e2d0d,
      emissiveIntensity: 0.75,
      roughness: 0.42,
      metalness: 0.25
    })
  );
  scene.add(cable);

  const cableEnd = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 12, 8),
    new THREE.MeshBasicMaterial({ color: 0xff7b42 })
  );
  cableEnd.position.copy(cableCurve.getPointAt(0.985));
  scene.add(cableEnd);

  const dustPositions = new Float32Array(150 * 3);
  for (let i = 0; i < 150; i += 1) {
    dustPositions[i * 3] = Math.sin(i * 17.13) * 3.2;
    dustPositions[i * 3 + 1] = 0.35 + (i % 13) * 0.22;
    dustPositions[i * 3 + 2] = 7 - (i % 31) * 0.52;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(
    dustGeometry,
    new THREE.PointsMaterial({ color: 0x9da59d, size: 0.018, transparent: true, opacity: 0.34 })
  );
  scene.add(dust);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: 'low-power'
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  let currentProgress = 0;

  function render() {
    const t = clamp01(currentProgress);
    const position = cameraPath.getPointAt(t);
    const lookT = t > 0.87 ? Math.max(0, t - 0.13) : Math.min(1, t + 0.13);
    const lookAhead = cameraPath.getPointAt(lookT);
    camera.position.copy(position);
    camera.lookAt(lookAhead.x, lookAhead.y - 0.22, lookAhead.z);
    renderer.render(scene, camera);
  }

  function resize() {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    render();
  }

  function setProgress(value) {
    currentProgress = clamp01(value);
    render();
  }

  resize();
  window.addEventListener('resize', resize);

  return {
    setProgress,
    dispose() {
      window.removeEventListener('resize', resize);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((entry) => entry.dispose());
        }
      });
      renderer.dispose();
    }
  };
}
