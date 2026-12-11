import {
  ListeningTaskBase,
  type ListeningProblemData,
} from "../../../components/question/ListeningTaskBase";

/** "Listen to a conversation between a professor and a student." A man and
 * a woman get the test's plain "Listen to a conversation." */
function conversationPrompt({ audioSegments }: ListeningProblemData): string {
  const roles = [
    ...new Set(
      audioSegments.map((s) => s.role).filter((r) => r !== "Narrator"),
    ),
  ];
  if (roles.length !== 2 || roles.includes("Man"))
    return "Listen to a conversation.";
  const [a, b] = roles.map((r) => {
    const noun = r.toLowerCase();
    return `${/^[aeiou]/.test(noun) ? "an" : "a"} ${noun}`;
  });
  return `Listen to a conversation between ${a} and ${b}.`;
}

export function ConversationPage() {
  return (
    <ListeningTaskBase
      taskId="toefl/listening/conversation"
      layout="talk"
      listenPrompt={conversationPrompt}
      title="Listen to a Conversation"
      subtitle="Listen to the audio and answer the questions."
      backTo="/toefl"
      showSpeedControl
    />
  );
}

export function LecturePage() {
  return (
    <ListeningTaskBase
      taskId="toefl/listening/lecture"
      layout="talk"
      title="Listen to a Lecture"
      subtitle="Listen to the audio and answer the questions."
      backTo="/toefl"
      showSpeedControl
    />
  );
}

/** Where the announcement is heard, e.g. "on the campus radio". */
type AnnouncementData = ListeningProblemData & { setting?: string };

/** "Listen to an announcement in a classroom." */
function announcementPrompt(data: ListeningProblemData): string {
  const { setting } = data as AnnouncementData;
  return setting
    ? `Listen to an announcement ${setting}.`
    : "Listen to an announcement.";
}

export function AnnouncementPage() {
  return (
    <ListeningTaskBase
      taskId="toefl/listening/announcement"
      layout="talk"
      listenPrompt={announcementPrompt}
      title="Listen to an Announcement"
      subtitle="Listen to the audio and answer the questions."
      backTo="/toefl"
      showSpeedControl
    />
  );
}
