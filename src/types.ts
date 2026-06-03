export interface AgentInfo {
  id: string;
  hostname: string;
  username: string;
  os: string;
  ip: string;
  lastSeen: Date;
}

export interface C2Command {
  id: string;
  type: 'shell' | 'upload' | 'download' | 'screenshot' | 'keylogger' | 'persistence' | 'exit';
  args: string[];
}

export interface CommandResult {
  commandId: string;
  agentId: string;
  status: 'success' | 'error';
  output: string; // Base64 encoded payload or command output logs
}