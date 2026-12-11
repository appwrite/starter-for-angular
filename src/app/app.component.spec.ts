import { NgZone } from '@angular/core';
import { Client } from 'appwrite';
import { expect, it, vi } from 'vitest';
import { AppComponent } from './app.component';

it('shows a successful ping in the request log', async () => {
  const endpoint = vi.spyOn(Client.prototype, 'setEndpoint').mockReturnThis();
  const ping = vi.spyOn(Client.prototype, 'ping').mockResolvedValue('Pong!');
  try {
    const component = new AppComponent(new NgZone({}));
    await component.sendPing();

    expect(ping).toHaveBeenCalledOnce();
    expect(component.status).toBe('success');
    expect(component.showLogs).toBe(true);
    expect(component.logs[0]).toMatchObject({ method: 'GET', path: '/v1/ping', status: 200 });
  } finally {
    ping.mockRestore();
    endpoint.mockRestore();
  }
});
