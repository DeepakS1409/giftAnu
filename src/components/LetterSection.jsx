import React, { useState } from 'react';
import { Heart, MailOpen, X } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './LetterSection.css';

const LETTER_PARAGRAPHS = [
  { text: 'Dear Anushuvetha ❤️,', greeting: true },
  {
    text: "Honestly, I don't even know where to start. Some people come into our lives unexpectedly, but slowly become one of the most important parts of our lives. You are one such person to me. ❤️",
  },
  {
    text: "Nee enakku just oru friend mattum illa. You're more than that. You're like my second mother, a wonderful sister, and truly a precious gift from another mom. 🥹❤️",
    highlight: true,
  },
  {
    text: 'Ennathan namakkulla sanda vandhaalum, misunderstandings irundhaalum, naan unna vittu poga maaten. Unkooda pesama irundha andha long gap enakku romba kashtama irundhuchu. Adhuku reason naan unna hurt pannirundha, genuinely sorry. 😔',
  },
  {
    text: 'After a long time, I finally found someone with whom I can share my happiness, sadness, silly thoughts and even my smallest problems. And honestly, epdi unna easy-ah vittu poga mudiyum?',
  },
  {
    text: 'Sometimes I think, nee dhaan first en kitta vandhu pesama irundhirundha, maybe namma friends-ah kooda aagirukka maatom. Maybe I would have missed such a beautiful person in my life. So, thank you for taking that first step. ❤️',
  },
  {
    text: 'I always thank God for bringing someone like you into my life. Un presence enakku evlo important-nu words-la explain panna mudiyadhu.',
  },
  {
    text: "I've seen so many downs in my life. Sometimes everything felt difficult, but even in those moments, nee enakku oru positive support-ah irundhirukka. Maybe unakku adhu periya vishayama theriyama irukkalam, but it genuinely means a lot to me.",
  },
  {
    text: 'You taught me how beautiful a female friendship can be.',
    highlight: true,
  },
  {
    text: 'Not every beautiful bond needs a name or explanation. Sometimes, a person simply becomes family.',
    highlight: true,
  },
  { text: 'And one more important thing... 😂🍚' },
  {
    text: 'Unakku soru evlo pudikkum-nu enakku theriyum! Soru illama un life complete aaguma-nu theriyala. But en life-la nee irukkuradhu definitely oru blessing! 😂❤️',
  },
  {
    text: "I don't promise that we'll never fight again. We might argue, misunderstand each other and sometimes even stop talking. But I hope we never allow those little moments to destroy this beautiful bond.",
  },
  {
    text: "I don't want our friendship to be just a temporary chapter. I want it to be one of those beautiful memories that stays with us even after years.",
  },
  {
    text: "No matter how many times we fight, no matter how many days we don't talk, one thing I want you to know is that I will never intentionally walk away from this friendship. 🫂",
    highlight: true,
  },
  {
    lines: [
      'Thank you for listening to me.',
      'Thank you for understanding me.',
      'Thank you for supporting me.',
      'Thank you for being that positive person in my life.',
      'And most importantly, thank you for being YOU.',
    ],
  },
  {
    text: 'I may not express everything perfectly, but please remember this:',
  },
  {
    text: 'You are not just a friend in my life. You are family, a blessing, and one of the most precious gifts God has given me. 🥺❤️',
    highlight: true,
  },
  {
    text: 'Stay the same, keep smiling, keep eating your favourite soru, and never forget how special you are!',
  },
  {
    text: 'Forever grateful for you, Anu. ❤️🫂',
  },
  {
    text: 'With lots of care, love and friendship,',
    closing: true,
  },
];

export function LetterSection() {
  const [ref, isVisible] = useScrollReveal();
  const [phase, setPhase] = useState('closed'); // 'closed' | 'opening' | 'open'

  const handleOpen = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    setTimeout(() => {
      setPhase('open');
    }, 850);
  };

  const handleClose = () => {
    setPhase('closed');
    const el = document.getElementById('letter');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="letter" className="section-container letter-section">
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-heading">
          <span className="section-eyebrow">A Letter From My Heart 💌</span>
          <h2 className="section-title">
            A Letter I Couldn&apos;t Express Completely...
          </h2>
        </div>

        {phase !== 'open' ? (
          <div className="envelope-stage">
            <div
              className={`glass-envelope ${
                phase === 'opening' ? 'glass-envelope--opening' : ''
              }`}
              onClick={handleOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen();
                }
              }}
              aria-label="Open the glass envelope to read the letter"
            >
              <div className="envelope-back glass-panel" />
              <div className="envelope-letter-peek glass-layer-inner">
                <span className="font-serif">Dear Anushuvetha ❤️</span>
              </div>
              <div className="envelope-front glass-panel">
                <div className="envelope-seal">
                  <Heart size={22} />
                </div>
              </div>
              <div className="envelope-flap" />
            </div>

            <button
              type="button"
              className="glass-btn envelope-open-btn"
              onClick={handleOpen}
            >
              <MailOpen size={18} />
              <span>Open My Heart 💌</span>
            </button>
          </div>
        ) : (
          <div className="letter-paper-wrap">
            <div className="letter-ambient-glow" aria-hidden="true" />
            <article className="letter-paper glass-panel">
              <div className="letter-paper__top">
                <span className="letter-paper__tag glass-layer-inner">
                  From The Heart 💌
                </span>
                <button
                  type="button"
                  className="glass-btn glass-btn-subtle letter-close-btn"
                  onClick={handleClose}
                >
                  <X size={16} />
                  <span>Close Letter</span>
                </button>
              </div>

              <div className="letter-body">
                {LETTER_PARAGRAPHS.map((item, idx) => {
                  const delayStyle = {
                    animationDelay: `${Math.min(idx * 0.08, 1.4)}s`,
                  };

                  if (item.lines) {
                    return (
                      <div
                        key={idx}
                        className="letter-para letter-para--lines"
                        style={delayStyle}
                      >
                        {item.lines.map((line, lineIdx) => (
                          <p key={lineIdx}>{line}</p>
                        ))}
                      </div>
                    );
                  }

                  return (
                    <p
                      key={idx}
                      style={delayStyle}
                      className={`letter-para ${
                        item.greeting ? 'letter-para--greeting font-serif' : ''
                      } ${item.highlight ? 'letter-para--highlight' : ''} ${
                        item.closing ? 'letter-para--closing' : ''
                      }`}
                    >
                      {item.text}
                    </p>
                  );
                })}

                <div
                  className="letter-signature"
                  style={{ animationDelay: '1.5s' }}
                >
                  <span className="letter-signature__text font-serif">
                    YOUR FOREVER FRIEND ❤️
                  </span>
                </div>
              </div>

              <div className="letter-paper__bottom">
                <button
                  type="button"
                  className="glass-btn glass-btn-subtle"
                  onClick={handleClose}
                >
                  <X size={16} />
                  <span>Close Letter</span>
                </button>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
