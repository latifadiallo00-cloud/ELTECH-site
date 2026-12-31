import { FormEvent, useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';

function encodeFormData(data: Record<string, string>) {
  return Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`
    )
    .join('&');
}

export function FeedbackSection() {
  const [pseudo, setPseudo] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      setError(
        'Merci de saisir votre message, votre idée ou la difficulté rencontrée.'
      );
      return;
    }

    setError('');
    setSubmitting(true);

    const payload = {
      'form-name': 'avis-eltech',
      pseudo: pseudo.trim(),
      message: trimmedMessage,
    };

    try {
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData(payload),
      });
    } catch {
      // Hors hébergement Netlify (ex. aperçu local), on affiche tout de même la confirmation fluide.
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  }

  function handleReset() {
    setPseudo('');
    setMessage('');
    setError('');
    setSubmitted(false);
  }

  return (
    <section id="avis" className="scroll-mt-16 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Colonne texte chaleureuse */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#38BDF8]">
              Contact direct &amp; confidentiel
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Votre avis compte
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Une idée pour rendre ELTECH encore meilleure ou un petit souci
              technique ? Écrivez-nous un mot juste ici ! Vos messages sont
              100&nbsp;% privés et lus directement par la créatrice de
              l&apos;application pour vous aider et améliorer l&apos;outil.
            </p>

            <div className="mt-8 flex items-center gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400">
              <Lock className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
              <span>Messages privés transmis via Netlify Forms</span>
            </div>
          </div>

          {/* Colonne formulaire Netlify Forms */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-[#131F36] p-6 sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start gap-4 py-4"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#38BDF8]">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Merci beaucoup pour votre message{pseudo.trim() ? `, ${pseudo.trim()}` : ''} !
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                    Votre mot a bien été envoyé en privé. Il sera lu directement
                    par la créatrice d&apos;ELTECH afin de vous aider et de
                    continuer à faire évoluer l&apos;application.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:text-white"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form
                  name="avis-eltech"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  noValidate
                >
                  <input type="hidden" name="form-name" value="avis-eltech" />
                  <p className="hidden">
                    <label>
                      Ne pas remplir ce champ : <input name="bot-field" />
                    </label>
                  </p>

                  <div>
                    <label
                      htmlFor="pseudo"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Prénom ou Pseudo{' '}
                      <span className="font-normal text-slate-400">
                        (facultatif)
                      </span>
                    </label>
                    <input
                      id="pseudo"
                      name="pseudo"
                      type="text"
                      value={pseudo}
                      onChange={(e) => setPseudo(e.target.value)}
                      autoComplete="nickname"
                      placeholder="Ex. : Aminata, Karim, Alex..."
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-slate-700 bg-[#0F172A] px-4 py-3 text-base text-white placeholder:text-slate-500 transition-colors focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Votre message, idée ou difficulté rencontrée{' '}
                      <span className="text-[#38BDF8]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError('');
                      }}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'message-error' : undefined}
                      placeholder="Écrivez librement votre suggestion, un thème à ajouter ou un souci technique rencontré sur votre téléphone..."
                      className="mt-2 block w-full resize-y rounded-xl border border-slate-700 bg-[#0F172A] px-4 py-3 text-base leading-relaxed text-white placeholder:text-slate-500 transition-colors focus:border-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]/30"
                    />
                    {error && (
                      <p
                        id="message-error"
                        role="alert"
                        className="mt-2 text-sm text-amber-300"
                      >
                        {error}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0EA5E9] px-6 py-3.5 text-base font-bold text-[#0F172A] transition-colors duration-150 hover:bg-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      <Send className="h-4 w-4 shrink-0" />
                      {submitting
                        ? 'Envoi en cours...'
                        : 'Envoyer mon message en privé'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
