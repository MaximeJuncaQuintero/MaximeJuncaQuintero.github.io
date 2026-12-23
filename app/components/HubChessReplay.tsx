'use client'

import React, { useEffect, useState } from 'react'
import { useLanguage } from '@/app/context/LanguageContext'
import ChessBoard from './ChessBoard'

type Text = { en: string; fr: string }

interface Step {
  title:   Text
  action:  Text
  detail:  Text
  board?:  { fen: string; played: string; best: string; playedName: Text; bestName: Text; before: number; after: number }
  shares?: { label: Text; value: number }[]
  verdict?: { accepted: boolean; title: Text; text: Text }
}

const RED = '#d9604f'
const GREEN = '#3f9f80'

// Real run of 23 December 2026: figures and positions come from the agent's own log.
const STEPS: Step[] = [
  {
    title:  { en: 'Do I leave pieces undefended at a particular moment?', fr: 'Est-ce que je laisse mes pièces sans défense à un moment précis ?' },
    action: { en: 'The agent tests a hypothesis on my last 20 games.', fr: "L'agent teste une hypothèse sur mes 20 dernières parties." },
    detail: { en: 'Yes, mostly early on. 8 of my 17 undefended pieces came in the first 10 moves.', fr: 'Oui, surtout au début. 8 de mes 17 pièces laissées sans défense l’ont été dans les 10 premiers coups.' },
    shares: [
      { label: { en: 'Share of these mistakes made in moves 1 to 10', fr: 'Part de ces erreurs faites entre les coups 1 et 10' }, value: 47 },
      { label: { en: 'Share of all my moves played in moves 1 to 10', fr: 'Part de tous mes coups joués entre les coups 1 et 10' }, value: 31 },
    ],
  },
  {
    title:  { en: 'I grab a pawn and expose my queen', fr: 'Je prends un pion et j’expose ma dame' },
    action: { en: 'The agent checks an example with Stockfish: game 1, move 8.', fr: "L'agent vérifie un exemple avec Stockfish : partie 1, coup 8." },
    detail: { en: 'My knight was shielding the queen. Once it takes on e4, White can take my queen on e7.', fr: 'Mon cavalier protégeait la dame. Une fois qu’il prend en e4, les Blancs peuvent prendre ma dame en e7.' },
    board:  { fen: 'rnb2rk1/ppppqppp/5n2/1N4B1/1b2P3/2N5/PPPQ1PPP/R3KB1R', played: 'f6e4', best: 'd7d5', playedName: { en: 'Nxe4', fr: 'Cxe4' }, bestName: { en: 'd5', fr: 'd5' }, before: 45, after: 11 },
  },
  {
    title:  { en: 'A winning position slips away', fr: 'Une position gagnante m’échappe' },
    action: { en: 'It checks a second example: same game, move 16.', fr: 'Il vérifie un deuxième exemple : même partie, coup 16.' },
    detail: { en: 'I take the knight with my rook and leave my bishop on f1, where the king can take it.', fr: 'Je prends le cavalier avec ma tour et je laisse mon fou en f1, où le roi peut le prendre.' },
    board:  { fen: 'r3N1k1/pp3ppp/2n5/2Qp2q1/8/8/PPP2PPP/R3Kb1R', played: 'a8e8', best: 'f1g2', playedName: { en: 'Rxe8+', fr: 'Txe8+' }, bestName: { en: 'Bxg2', fr: 'Fxg2' }, before: 87, after: 35 },
  },
  {
    title:  { en: 'The same reflex in another game', fr: 'Le même réflexe dans une autre partie' },
    action: { en: 'It looks for proof in a different game: game 2, move 5.', fr: 'Il cherche une preuve dans une autre partie : partie 2, coup 5.' },
    detail: { en: 'My knight takes the pawn on e4, straight in front of the white queen.', fr: 'Mon cavalier prend le pion en e4, juste devant la dame blanche.' },
    board:  { fen: 'rnbqk1r1/ppppbppp/5n2/1B2Q3/3PP3/8/PPP2PPP/RNB1K1NR', played: 'f6e4', best: 'a7a6', playedName: { en: 'Nxe4', fr: 'Cxe4' }, bestName: { en: 'a6', fr: 'a6' }, before: 44, after: 13 },
  },
  {
    title:  { en: 'The code sends the draft back', fr: 'Le code renvoie le brouillon' },
    action: { en: 'The agent tries to publish its plan.', fr: "L'agent essaie de publier son plan." },
    detail: { en: 'Three examples were checked, but only one hypothesis had been tested. The code requires two, so the agent goes back to work.', fr: "Trois exemples ont été vérifiés, mais une seule hypothèse a été testée. Le code en exige deux : l'agent se remet au travail." },
    verdict: { accepted: false, title: { en: 'Plan refused', fr: 'Plan refusé' }, text: { en: 'Test at least two different hypotheses before concluding.', fr: 'Teste au moins deux hypothèses différentes avant de conclure.' } },
  },
  {
    title:  { en: 'Is it because I play too fast?', fr: 'Est-ce parce que je joue trop vite ?' },
    action: { en: 'The agent tests thinking time.', fr: "L'agent teste le temps de réflexion." },
    detail: { en: 'The opposite shows up: 5 of the 17 mistakes came after 20 seconds of thought or more. It is a small sample.', fr: "C'est plutôt l'inverse : 5 des 17 erreurs arrivent après 20 secondes de réflexion ou plus. L'échantillon reste petit." },
    shares: [
      { label: { en: 'Share of these mistakes after 20 seconds or more', fr: 'Part de ces erreurs après 20 secondes ou plus' }, value: 29 },
      { label: { en: 'Share of all my moves that took that long', fr: 'Part de tous mes coups aussi longs' }, value: 12 },
    ],
  },
  {
    title:  { en: 'Is it worse after a loss?', fr: 'Est-ce pire après une défaite ?' },
    action: { en: "The agent tests the previous game's result.", fr: "L'agent teste le résultat de la partie d'avant." },
    detail: { en: 'Barely. 9 of the 17 mistakes came right after a loss, and so did 9 of the 20 games.', fr: 'À peine. 9 des 17 erreurs suivent une défaite, tout comme 9 des 20 parties.' },
    shares: [
      { label: { en: 'Share of these mistakes in games after a loss', fr: 'Part de ces erreurs dans une partie après une défaite' }, value: 53 },
      { label: { en: 'Share of my games played after a loss', fr: 'Part de mes parties jouées après une défaite' }, value: 45 },
    ],
  },
  {
    title:  { en: 'This time the plan goes through', fr: 'Cette fois, le plan passe' },
    action: { en: 'The agent publishes. I can accept, adjust or refuse it.', fr: "L'agent publie. Je peux valider, ajuster ou refuser." },
    detail: { en: 'Priority: pieces left undefended. Goal for the week: go from 1.2 per game to 1.', fr: 'Priorité : les pièces laissées sans défense. Objectif de la semaine : passer de 1,2 par partie à 1.' },
    verdict: { accepted: true, title: { en: 'My rule before each move', fr: 'Ma règle avant chaque coup' }, text: { en: "Check that the square I'm moving to is protected, and that I'm not leaving another piece undefended.", fr: 'Vérifier que la case où je vais est protégée et que je ne laisse pas une autre pièce sans défense.' } },
  },
]

const UI = {
  en: { back: 'Back', next: 'Next step', again: 'Start again', play: 'Play', pause: 'Pause', step: 'Step', best: 'Best', played: 'Played', odds: 'My chances of winning, according to Stockfish' },
  fr: { back: 'Retour', next: 'Étape suivante', again: 'Recommencer', play: 'Lecture', pause: 'Pause', step: 'Étape', best: 'Meilleur', played: 'Joué', odds: 'Mes chances de gain, selon Stockfish' },
}

function Bar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-3 rounded-sm overflow-hidden" style={{ background: 'var(--border)' }}>
      <div className="h-full" style={{ width: `${value}%`, background: color }} />
    </div>
  )
}

export default function HubChessReplay() {
  const { lang } = useLanguage()
  const t = UI[lang]
  const [index, setIndex] = useState(1) // opens on the first chessboard
  const [playing, setPlaying] = useState(false)
  const last = STEPS.length - 1
  const step = STEPS[index]

  useEffect(() => {
    if (!playing) return
    if (index === last) { setPlaying(false); return }
    const timer = setTimeout(() => setIndex(index + 1), 5000)
    return () => clearTimeout(timer)
  }, [playing, index, last])

  const go = (i: number) => { setPlaying(false); setIndex(i) }
  const button = 'min-h-[44px] px-4 rounded-xl border text-sm font-semibold disabled:opacity-40'

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
      <div className="aspect-square rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border)', background: 'var(--surface-2)' }}>
        {step.board && (
          <ChessBoard {...step.board} label={`${t.played}: ${step.board.playedName[lang]}. ${t.best}: ${step.board.bestName[lang]}.`} />
        )}
        {step.shares && (
          <div className="h-full p-6 sm:p-10 flex flex-col justify-center gap-8">
            {step.shares.map((s, i) => (
              <div key={s.value}>
                <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>{s.label[lang]}</p>
                <p className="text-4xl sm:text-5xl font-bold mb-3" style={{ color: 'var(--text)' }}>{s.value}{lang === 'fr' ? ' %' : '%'}</p>
                <Bar value={s.value} color={i ? 'var(--accent)' : RED} />
              </div>
            ))}
          </div>
        )}
        {step.verdict && (
          <div className="h-full p-6 sm:p-10 flex flex-col justify-center gap-4 border-t-4" style={{ borderColor: step.verdict.accepted ? GREEN : RED }}>
            <p className="text-3xl sm:text-4xl font-bold" style={{ color: step.verdict.accepted ? GREEN : RED }}>{step.verdict.title[lang]}</p>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--text)' }}>{step.verdict.text[lang]}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-8 gap-1">
          {STEPS.map((s, i) => (
            <button
              key={s.title.en}
              onClick={() => go(i)}
              aria-label={`${t.step} ${i + 1}: ${s.title[lang]}`}
              aria-current={i === index ? 'step' : undefined}
              className="h-11 border-t-4 text-xs font-semibold"
              style={{
                borderColor: i > index ? 'var(--border)' : s.verdict && !s.verdict.accepted ? RED : 'var(--accent)',
                color: i === index ? 'var(--text)' : 'var(--text-muted)',
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="flex-1 min-h-[210px] sm:min-h-[180px]" aria-live="polite">
          <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>{step.action[lang]}</p>
          <h3 className="text-lg sm:text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>{step.title[lang]}</h3>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>{step.detail[lang]}</p>
        </div>

        <div className={`space-y-3 ${step.board ? '' : 'invisible hidden lg:block'}`} aria-hidden={!step.board}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.odds}</p>
          {[
            { name: `${t.best} ${step.board?.bestName[lang]}`, value: step.board?.before ?? 0, color: GREEN },
            { name: `${t.played} ${step.board?.playedName[lang]}`, value: step.board?.after ?? 0, color: RED },
          ].map(row => (
            <div key={row.color} className="grid grid-cols-[7rem_1fr_3rem] gap-3 items-center text-sm" style={{ color: 'var(--text)' }}>
              <span>{row.name}</span>
              <Bar value={row.value} color={row.color} />
              <strong className="text-right">{row.value}{lang === 'fr' ? ' %' : '%'}</strong>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <button onClick={() => go(index - 1)} disabled={index === 0} className={button} style={{ borderColor: 'var(--border-2)', color: 'var(--text)' }}>{t.back}</button>
          <button
            onClick={() => { if (!playing) setIndex(index === last ? 0 : index + 1); setPlaying(!playing) }}
            className={button}
            style={{ borderColor: 'var(--border-2)', color: 'var(--text)' }}
          >
            {playing ? t.pause : t.play}
          </button>
          <button onClick={() => go(index === last ? 0 : index + 1)} className={`${button} flex-1`} style={{ background: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--bg)' }}>
            {index === last ? t.again : t.next}
          </button>
        </div>
      </div>
    </div>
  )
}
