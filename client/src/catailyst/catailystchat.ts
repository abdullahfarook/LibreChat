import { makeAutoObservable, observable, runInAction } from "mobx";
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';


export class CatalystChatStore {
  private _connection: HubConnection | null = null;
  private _isConnected = false;
  private _isLoading = false;
  private _messages: string[] = [];
  private _message: string = "";
  private _error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  get isConnected() {
    return this._isConnected;
  }

  get isLoading() {
    return this._isLoading;
  }

  get messages() {
    return this._messages;
  }

  get message() {
    return this._message;
  }

  get error() {
    return this._error;
  }

  async connect() {
    if (this._connection) {
      return;
    }

    this._isLoading = true;
    this._error = null;

    try {
      this._connection = new HubConnectionBuilder()
        .withUrl("/api/chat/catalyst")
        .build();

      this._connection.on("message", (message: string) => {
        runInAction(() => {
          this._messages.push(message);
        });
      });
      await this._connection.start();
      this._isConnected = true;
    } catch (error) {
      this._error = typeof error === "string" ? error : (error instanceof Error ? error.message : JSON.stringify(error));
      this._isConnected = false;
    } finally {
      this._isLoading = false;
    }
  }

  sendMessage(message: string) {
    if (!this._connection) {
      return;
    }

    this._connection.invoke("SendMessage", message);
  }

  disconnect() {
    if (!this._connection) {
      return;
    }
    
    // this._connection.stop();
    this._connection = null;
    this._isConnected = false;
  }

  clearMessages() {
    this._messages = [];
  } 

  clearMessage() {
    this._message = "";
  }

  setMessage(message: string) {
    this._message = message;
  }

  addMessage(message: string) {
    this._messages.push(message);
  }
}