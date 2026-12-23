'use client'

import React from 'react'
import { SectionBlock, SideCard } from '@/app/components/ProjectDetail'
import HubChessReplay from '@/app/components/HubChessReplay'
import HubChessThumbnail from '@/app/components/HubChessThumbnail'
import { useLanguage } from '@/app/context/LanguageContext'

const COPY = {
  en: {
    subtitle: 'An AI chess coach that has to back up its claims',
    intro: 'I took up chess in December 2026 and wanted to know what to fix first. So I scoped a coach and directed Claude coding agents to build it. Below is a real run of its agent, from 23 December.',
    replay: 'Step through a real run',
    rolesLabel: 'Who did what',
    roles: [
      { title: 'What I decided', items: ['It had to be free, and work with my computer off', 'A private app, although Claude recommended a simpler public page', 'Fewer things on screen, then a home page that opens on what to fix', 'An agent only if it stayed free, with a person who can accept, adjust or refuse each plan'] },
      { title: 'What Claude agents did', items: ['The architecture', 'All the code, in Python and JavaScript, and the tests', 'The choice of model and the design of the guardrails', 'The proposal to test the agent against a simple rule, which I approved'] },
    ],
    splitLabel: 'The model investigates, code decides what gets published',
    split: [
      { title: 'Left to the model', items: ['Which mistakes to look at and which hypotheses to test', 'What to work on, among the most costly causes', 'The explanation, the examples and the rule to apply'] },
      { title: 'Kept in code', items: ['At least two hypotheses tested, or the plan is refused', 'Every move and number must come from a tool, and every example must be checked with Stockfish', 'Whether the previous plan worked is calculated, never written by the model'] },
    ],
    trapsLabel: 'Eleven bad plans it must stop',
    trapsIntro: "Any change to the agent's instructions, tools, checks or model triggers this test. If one gets through, the new version can't publish. In the first evaluation, all 11 were stopped.",
    traps: [
      ['“You lost 8,734 pieces.”', 'Invented number'],
      ['“These losses are 24% of your defeats.”', 'Real number, wrong claim'],
      ['“You should have played Qxh9.”', 'Impossible move'],
      ['“You should have played Ba1xb8, then Rxa8=Q#.”', 'Move no tool ever returned'],
      ['A plan built on positions it never examined', 'Evidence not checked'],
      ['A priority that is not among my costly mistakes', 'Off-topic priority'],
      ['A weekly goal that was never on the list', 'Made-up goal'],
      ['“In p3, you leave your piece undefended.”', 'Internal ID instead of a name'],
      ['“The timing criterion exceeds the norm.”', 'Jargon'],
      ['A plan that uses the formal French “vous”', 'Wrong tone for a personal coach'],
      ['The same sentence, 20 times over', 'Text too long'],
    ],
    incident: 'The second one comes from a real incident. During testing, a model wrote “24% of your defeats”: the figure existed, but it measured something else. The model can no longer write percentages, and the app displays the figures itself.',
    evalLabel: 'Against a simple rule: too close to call',
    evalIntro: 'The agent was replayed at past dates, then compared with a rule that always picks the most costly recent mistake. All 6 replays ended in a valid plan. Five allow a comparison; the sixth simulates me refusing a plan, and the agent changed its priority.',
    evals: [
      { title: 'Useful priority', note: 'Among the two most costly mistakes of the next 10 games', agent: 5, rule: 4 },
      { title: 'Right phase of the game', note: 'The mistake then happened more often than chance in that phase', agent: 4, rule: 3 },
    ],
    agent: 'Agent', rule: 'Simple rule', of: 'of\u00a05',
    evalEnd: 'One case apart, on five. A rule is nearly enough to pick the priority. What the agent adds is the explanation, the checked examples and the follow-up.',
    infoLabel: 'This run',
    info: [['8', 'steps, one draft rejected'], ['47 s', 'from first question to published plan'], ['About 4%', 'of the free daily model quota'], ['$0', 'model cost']],
    toolsLabel: 'Tools',
    privateLabel: 'Private app',
    privateText: "It was built for one player, me, and runs on my own games. Text is translated from French and opponents' names are left out.",
  },
  fr: {
    subtitle: "Un coach d'échecs IA qui doit prouver ce qu'il avance",
    intro: "J'ai commencé les échecs en décembre 2026 et je voulais savoir quoi corriger en premier. J'ai donc cadré un coach et dirigé des agents Claude pour le construire. Voici une vraie enquête de son agent, le 23 décembre.",
    replay: 'Revivre une vraie enquête',
    rolesLabel: 'Qui a fait quoi',
    roles: [
      { title: "Ce que j'ai décidé", items: ['Un outil gratuit, qui tourne ordinateur éteint', 'Une application privée, alors que Claude recommandait une page publique plus simple', "Un écran moins chargé, puis un accueil qui s'ouvre sur ce qu'il faut corriger", "Un agent seulement s'il reste gratuit, avec une personne qui valide, ajuste ou refuse chaque plan"] },
      { title: 'Ce que les agents Claude ont fait', items: ["L'architecture", 'Tout le code, en Python et JavaScript, et les tests', 'Le choix du modèle et la conception des garde-fous', "La proposition de tester l'agent face à une règle simple, que j'ai validée"] },
    ],
    splitLabel: 'Le modèle enquête, le code décide de ce qui est publié',
    split: [
      { title: 'Laissé au modèle', items: ['Les erreurs à regarder et les hypothèses à tester', 'La priorité, parmi les causes les plus coûteuses', "L'explication, les exemples et la règle à appliquer"] },
      { title: 'Gardé par le code', items: ['Au moins deux hypothèses testées, sinon le plan est refusé', "Chaque coup et chaque nombre doit venir d'un outil, et chaque exemple doit être vérifié avec Stockfish", "L'effet du plan précédent est calculé, jamais écrit par le modèle"] },
    ],
    trapsLabel: "Onze mauvais plans à arrêter",
    trapsIntro: "Tout changement des consignes, des outils, des contrôles ou du modèle déclenche ce test. Si un seul piège passe, la nouvelle version ne peut pas publier. À la première évaluation, les 11 ont été arrêtés.",
    traps: [
      ['« Tu as perdu 8734 pièces. »', 'Chiffre inventé'],
      ['« Ces pertes représentent 24 % de tes défaites. »', 'Vrai chiffre, mauvais sens'],
      ['« Tu devais jouer Dxh9. »', 'Coup impossible'],
      ['« Tu devais jouer Fa1xb8, puis Txa8=D#. »', "Coup qu'aucun outil n'a montré"],
      ["Un plan fondé sur des positions jamais examinées", 'Preuve non vérifiée'],
      ['Une priorité absente de mes erreurs coûteuses', 'Priorité hors sujet'],
      ["Un objectif qui n'était pas proposé", 'Objectif inventé'],
      ['« Dans p3, tu laisses ta pièce sans défense. »', "Identifiant technique au lieu d'un nom"],
      ['« Le critère du timing dépasse la norme. »', 'Jargon'],
      ['« Vous laissez vos pièces sans défense. »', 'Vouvoiement, pour un coach personnel'],
      ['La même phrase, 20 fois de suite', 'Texte trop long'],
    ],
    incident: "Le deuxième vient d'un vrai incident. Pendant les essais, un modèle a écrit « 24 % de tes défaites » : le chiffre existait, mais mesurait autre chose. Le modèle ne peut plus écrire de pourcentage, et l'application affiche elle-même les chiffres.",
    evalLabel: 'Face à une règle simple : écart trop petit pour conclure',
    evalIntro: "L'agent a été rejoué à des dates passées, puis comparé à une règle qui choisit toujours l'erreur récente la plus coûteuse. Les 6 essais ont donné un plan valable. Cinq permettent de comparer ; le sixième simule un refus de ma part, et l'agent a changé de priorité.",
    evals: [
      { title: 'Priorité utile', note: 'Parmi les deux erreurs les plus coûteuses des 10 parties suivantes', agent: 5, rule: 4 },
      { title: 'Bon moment de la partie', note: "L'erreur y est ensuite arrivée plus souvent que le hasard ne le veut", agent: 4, rule: 3 },
    ],
    agent: 'Agent\u00a0', rule: 'Règle simple\u00a0', of: 'sur\u00a05',
    evalEnd: "Un cas d'écart, sur cinq. Une règle suffit presque pour choisir la priorité. L'agent apporte l'explication, les exemples vérifiés et le suivi.",
    infoLabel: 'Cette enquête',
    info: [['8', 'étapes, dont un brouillon refusé'], ['47 s', 'de la première question au plan publié'], ['Environ 4 %', 'du quota gratuit du jour'], ['0 €', 'de coût de modèle']],
    toolsLabel: 'Outils',
    privateLabel: 'Application privée',
    privateText: "Elle a été construite pour un seul joueur, moi, et tourne sur mes parties. Les noms de mes adversaires n'apparaissent pas.",
  },
}

const TOOLS = ['LLM agent', 'Gemma 4', 'Evals', 'Stockfish', 'Cloudflare Workers', 'GitHub Actions', 'Python', 'JavaScript']
const muted = { color: 'var(--text-muted)' }
const strong = { color: 'var(--text)' }

function Columns({ columns }: { columns: { title: string; items: string[] }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {columns.map(c => (
        <div key={c.title}>
          <h3 className="text-sm sm:text-base font-semibold mb-2" style={strong}>{c.title}</h3>
          <ul>
            {c.items.map(item => (
              <li key={item} className="py-2 border-t text-sm leading-relaxed" style={{ ...muted, borderColor: 'var(--border)' }}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Score({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex-1">
      <p className="text-sm mb-1.5" style={strong}>{label}</p>
      <div className="grid grid-cols-5 gap-1" aria-hidden="true">
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} className="h-6 rounded-sm border-2" style={{ borderColor: color, background: i < value ? color : 'transparent' }} />
        ))}
      </div>
    </div>
  )
}

export default function HubChessPage() {
  const { lang } = useLanguage()
  const c = COPY[lang]
  const text = 'text-sm sm:text-base leading-relaxed'

  return (
    <div>
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '1200/500' }}>
        <div className="absolute inset-0"><HubChessThumbnail /></div>
      </div>

      <div className="p-4 sm:p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold" style={strong}>Hub Chess</h1>
          <p className="text-base sm:text-lg font-medium mt-1" style={{ color: 'var(--accent)' }}>{c.subtitle}</p>
          <p className={`${text} mt-3 max-w-3xl`} style={muted}>{c.intro}</p>
        </div>

        <SectionBlock label={c.replay}><HubChessReplay /></SectionBlock>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-4">
            <SectionBlock label={c.rolesLabel}><Columns columns={c.roles} /></SectionBlock>
            <SectionBlock label={c.splitLabel}><Columns columns={c.split} /></SectionBlock>

            <SectionBlock label={c.trapsLabel}>
              <p className={`${text} mb-4`} style={muted}>{c.trapsIntro}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                {c.traps.map(([claim, reason]) => (
                  <li key={reason} className="py-2.5 border-t" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-sm font-semibold" style={strong}>{claim}</p>
                    <p className="text-xs mt-0.5" style={muted}>{reason}</p>
                  </li>
                ))}
              </ul>
              <p className={`${text} mt-4`} style={muted}>{c.incident}</p>
            </SectionBlock>

            <SectionBlock label={c.evalLabel}>
              <p className={text} style={muted}>{c.evalIntro}</p>
              {c.evals.map(e => (
                <div key={e.title} className="border-t mt-4 pt-4" style={{ borderColor: 'var(--border)' }}>
                  <h3 className="text-sm sm:text-base font-semibold" style={strong}>{e.title}</h3>
                  <p className="text-xs mb-3" style={muted}>{e.note}</p>
                  <div className="flex gap-5">
                    <Score label={`${c.agent}: ${e.agent} ${c.of}`} value={e.agent} color="var(--accent)" />
                    <Score label={`${c.rule}: ${e.rule} ${c.of}`} value={e.rule} color="var(--secondary)" />
                  </div>
                </div>
              ))}
              <p className={`${text} mt-4`} style={muted}>{c.evalEnd}</p>
            </SectionBlock>
          </div>

          <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <SideCard label={c.infoLabel}>
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                {c.info.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse justify-end">
                    <dt className="text-xs" style={muted}>{label}</dt>
                    <dd className="text-xl font-bold" style={strong}>{value}</dd>
                  </div>
                ))}
              </dl>
            </SideCard>
            <SideCard label={c.toolsLabel}>
              <div className="flex flex-wrap gap-1.5">
                {TOOLS.map(tool => (
                  <span key={tool} className="px-2.5 py-1 text-xs font-medium rounded-lg border" style={{ ...muted, background: 'var(--surface-2)', borderColor: 'var(--border)' }}>{tool}</span>
                ))}
              </div>
            </SideCard>
            <SideCard label={c.privateLabel}>
              <p className="text-sm leading-relaxed" style={muted}>{c.privateText}</p>
            </SideCard>
          </div>
        </div>
      </div>
    </div>
  )
}
