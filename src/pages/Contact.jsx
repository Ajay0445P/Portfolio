import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
    const formRef = useRef();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ success: false, message: '' });

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ success: false, message: '' });

        // Replace these 3 strings with your actual EmailJS credentials
        const SERVICE_ID = 'service_l1dptix';
        const TEMPLATE_ID = 'template_2boyqiv';
        const PUBLIC_KEY = 'qMRo3NM_nbXh63EUE';

        emailjs
            .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
            .then(
                () => {
                    setLoading(false);
                    setStatus({ success: true, message: 'Message sent successfully! I will get back to you soon.' });
                    formRef.current.reset();
                },
                (error) => {
                    setLoading(false);
                    setStatus({ success: false, message: 'Failed to send message. Please try again later.' });
                    console.error('EmailJS Error:', error);
                }
            );
    };

    return (
        <div className="pt-32 pb-20 max-w-6xl mx-auto px-6">
            <div className="mb-12">
                <span className="text-violet-400 text-xs font-semibold uppercase tracking-widest">Get In Touch</span>
                <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">Let's build something together</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Contact Info Sidebar */}
                <div className="lg:col-span-5 space-y-6">
                    <p className="text-neutral-400 leading-relaxed">
                        Have a project in mind, a question, or want to work together? Feel free to send me a message!
                    </p>

                    <div className="space-y-4 pt-4">
                        <div className="flex items-center gap-4 bg-[#0e0f14] p-4 rounded-xl border border-neutral-800">
                            <div className="p-3 bg-violet-500/10 text-violet-400 rounded-lg">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-neutral-400 font-medium">Email</p>
                                <a href="mailto:ajaywadhvani9692@gmail.com" className="text-sm text-white font-medium hover:text-violet-400 transition-colors">
                                    ajaywadhvani9692@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 bg-[#0e0f14] p-4 rounded-xl border border-neutral-800">
                            <div className="p-3 bg-violet-500/10 text-violet-400 rounded-lg">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-neutral-400 font-medium">Phone</p>
                                <a href="tel:+917505879692" className="text-sm text-white font-medium hover:text-violet-400 transition-colors">
                                    +91 7505879692
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 bg-[#0e0f14] p-4 rounded-xl border border-neutral-800">
                            <div className="p-3 bg-violet-500/10 text-violet-400 rounded-lg">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-xs text-neutral-400 font-medium">Location</p>
                                <p className="text-sm text-white font-medium">Lucknow, Uttar Pradesh, India</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form Container */}
                <div className="lg:col-span-7">
                    <form
                        ref={formRef}
                        onSubmit={sendEmail}
                        className="space-y-6 bg-[#0e0f14] p-8 border border-neutral-800 rounded-2xl"
                    >
                        <div>
                            <label className="block text-sm text-neutral-400 mb-2 font-medium">Your Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-neutral-400 mb-2 font-medium">Your Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-neutral-400 mb-2 font-medium">Message</label>
                            <textarea
                                name="message"
                                required
                                rows="5"
                                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-white focus:outline-none focus:border-violet-500 transition-colors resize-none"
                                placeholder="Tell me about your project or inquiry..."
                            ></textarea>
                        </div>

                        {status.message && (
                            <div
                                className={`p-4 rounded-lg flex items-center gap-3 text-sm font-medium ${status.success
                                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                                    : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                                    }`}
                            >
                                {status.success ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                                {status.message}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-violet-800 text-white font-medium py-3 rounded-lg transition-all shadow-lg shadow-violet-600/20 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                'Sending...'
                            ) : (
                                <>
                                    Send Message
                                    <Send className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}