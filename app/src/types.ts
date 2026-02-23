type DeckId = string;
type QuestionId = string;
type Deck = {id :DeckId, title: string, deckIdList: Array<DeckId>}
type Question = {id: QuestionId, question: string, questionIdList: Array<QuestionId>}
type StatsEntry = {correctcount: number, wrongcount: number}
type Stats = {byDeck: Record<DeckId, StatsEntry>, byQuestion: Record<QuestionId, StatsEntry>}
type SessionState = {activeDeckId: DeckId|null, currentQuestionIndex: number, correctcount: number}
type AppState = {dataLoaded : boolean, session: SessionState | null, stats: Stats}