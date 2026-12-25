import { networkInterfaces } from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const exec = promisify(execFile);
const options = { encoding: "utf8", timeout: 8000, env: { LANG:"C", LC_ALL:"C", PATH:"/usr/bin:/usr/sbin:/bin:/sbin" } };

// networksetup lists hardware ports, including unplugged adapters and bridge interfaces.
// Accept only active physical Ethernet / Wi-Fi devices with a matching kernel address.
export function devices(list) {
  const ports = [];
  for (const block of list.split(/(?=^Hardware Port:)/m)) {
    const label = block.match(/^Hardware Port:\s*(.+)$/m)?.[1];
    const name = block.match(/^Device:[ \t]*(en\d+)$/m)?.[1];
    if (!label || !name || /bridge|virtual|vpn|bluetooth|iphone|ipad|thunderbolt bridge/i.test(label)) continue;
    ports.push(name);
  }
  return [...new Set(ports)];
}

export async function interfacesOnMac(run = exec, snapshot = networkInterfaces) {
  const { stdout } = await run("/usr/sbin/networksetup", ["-listallhardwareports"], options);
  // 沒有 IPv4 的硬體埠不需再逐一啟動 ifconfig。最後仍以最新網路狀態核對。
  const available = snapshot();
  const names = devices(stdout).filter(n => available[n]?.some(i => i.family === "IPv4" && !i.internal && i.cidr));
  const active = new Set();
  await Promise.all(names.map(async name => {
    try {
      const { stdout: status } = await run("/sbin/ifconfig", [name], options);
      if (/^\s*status: active\s*$/m.test(status) && /<UP[,>]/.test(status)
          && !/POINTOPOINT|LOOPBACK/.test(status)) active.add(name);
    } catch { /* An unplugged device is not a candidate. */ }
  }));
  const rows = snapshot();
  for (const name of active) {
    if (!rows[name]?.some(i => i.family === "IPv4" && !i.internal && i.cidr)) active.delete(name);
  }
  return { rows, active };
}
