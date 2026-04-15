declare global {
  interface Window {
    AndroidInterface?: {
      postMessage: (command: string) => void;
    };
  }
}

const commandMapping: Record<string, string> = {
  recoil: "chmod 777 /data/data/com.dts.freefireth/lib/libil2cpp.so /data/data/com.dts.freefiremax/lib/libil2cpp.so && sed -i 's/4D0AA0E1/0000A0E3/g' /data/data/com.dts.freefireth/lib/libil2cpp.so /data/data/com.dts.freefiremax/lib/libil2cpp.so",
  precision: "chmod 777 /data/data/com.dts.freefireth/lib/libil2cpp.so /data/data/com.dts.freefiremax/lib/libil2cpp.so && sed -i 's/0000A041/00000000/g' /data/data/com.dts.freefireth/lib/libil2cpp.so /data/data/com.dts.freefiremax/lib/libil2cpp.so && sed -i 's/00002041/00000000/g' /data/data/com.dts.freefireth/lib/libil2cpp.so /data/data/com.dts.freefiremax/lib/libil2cpp.so",
  aimbot: "settings put system accessibility_cursor_helper_enable 1 && settings put system view_scroll_friction 0.01",
  fps: "settings put system peak_refresh_rate 120.0 && settings put system min_refresh_rate 120.0",
  inputLag: "settings put system touch_response_time 0 && settings put system video_driver_control 1",
  optimize: "cmd power set-fixed-performance-mode-enabled true",
  delay: "settings put system touch.pressure.scale 0.001 && settings put global animator_duration_scale 0.5",
};

export function executeCommand(feature: string, enabled: boolean) {
  const command = commandMapping[feature];
  if (!command) return;

  if (enabled) {
    console.log(`[PWA] Enviando comando: ${feature}`);
    if (window.AndroidInterface) {
      window.AndroidInterface.postMessage(command);
    } else {
      console.log("Simulação (Navegador): " + command);
    }
  } else {
    console.log(`[PWA] Desativando: ${feature}`);
  }
}

export function executeAction(actionName: string) {
  console.log(`[PWA] Executando ação: ${actionName}`);
  if (window.AndroidInterface) {
    window.AndroidInterface.postMessage(actionName);
  } else {
    console.log("Simulação (Navegador): " + actionName);
  }
}
