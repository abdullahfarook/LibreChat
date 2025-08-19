import { useState } from 'react';
import { useRecoilValue } from 'recoil';
import { CSSTransition } from 'react-transition-group';
import type { TMessage } from 'librechat-data-provider';
import { useScreenshot, useMessageScrolling, useLocalize } from '~/hooks';
import ScrollToBottom from '~/components/Messages/ScrollToBottom';
import MultiMessage from './MultiMessage';
import { cn } from '~/utils';
import store from '~/store';

export default function MessagesView({
  messagesTree: _messagesTree,
}: {
  messagesTree?: TMessage[] | null;
}) {
  const [currentEditId, setCurrentEditId] = useState<number | string | null>(-1);

  const {
    conversation,
  } = useMessageScrolling(_messagesTree);

  const { conversationId } = conversation ?? {};

  return (
    <MultiMessage
      key={conversationId}
      messagesTree={_messagesTree ?? undefined}
      messageId={conversationId ?? null}
      setCurrentEditId={setCurrentEditId}
      currentEditId={currentEditId ?? null}
    />
   
  );
}
