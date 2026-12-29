export interface Chat {
  _id: string;
  isGroup: boolean;
  members: string[];
  title?: string | null;
  groupAdmin?: string | null;
  __v: number;
}

export type ChatsResponse = Chat[];
