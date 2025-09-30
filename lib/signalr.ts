"use client"

import * as signalR from "@microsoft/signalr"
import { env } from "./env"

export class SignalRService {
  private connection: signalR.HubConnection | null = null

  async connect(hubPath: string, token: string) {
    if (this.connection) {
      await this.disconnect()
    }

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(`${env.signalrHubUrl}${hubPath}`, {
        accessTokenFactory: () => token,
      })
      .withAutomaticReconnect()
      .build()

    await this.connection.start()
    return this.connection
  }

  async disconnect() {
    if (this.connection) {
      await this.connection.stop()
      this.connection = null
    }
  }

  getConnection() {
    return this.connection
  }
}

export const chatHub = new SignalRService()
export const notificationHub = new SignalRService()
export const feedHub = new SignalRService()
