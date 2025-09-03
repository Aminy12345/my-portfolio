'use client';
import * as React from 'react';
import Image from 'next/image';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card } from '@/components/ui/card';

// Jika Anda sudah punya shadcn dialog:
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState<'success' | 'error'>(
    'success'
  );
  const [modalMsg, setModalMsg] = React.useState<string>('');

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
    mode: 'onTouched',
  });

  const onSubmit = async (values: ContactValues) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setModalType('error');
        setModalMsg(
          data?.error ||
            'An unexpected error occurred. Kindly try again in a few moments.'
        );
        setModalOpen(true);
        return;
      }

      setModalType('success');
      setModalMsg(
        'Your message was sent successfully. I’ll get back to you soon.'
      );
      setModalOpen(true);
      form.reset();
    } catch (e: any) {
      setModalType('error');
      setModalMsg(
        e?.message ||
          'An unexpected error occurred. Kindly try again in a few moments.'
      );
      setModalOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id='contact'
      className='relative w-full overflow-hidden bg-background'
    >
      {/* Background bulat di kanan bawah */}
      <div className='pointer-events-none select-none absolute -bottom-10 -right-10 z-0 opacity-70'>
        <Image
          src='/images/contentgaris.png'
          alt='decor background'
          width={520}
          height={520}
          className='w-[260px] md:w-[420px] lg:w-[520px] h-auto'
          priority
        />
      </div>

      <div className='container mx-auto px-4 py-16'>
        <div className='mx-auto max-w-6xl'>
          <div className='grid items-stretch gap-10 md:grid-cols-2'>
            {/* Kiri: Tulisan saja */}
            <div className='relative z-10 flex flex-col justify-center'>
              <h2 className='text-4xl font-bold leading-tight tracking-tight'>
                Contact Me
              </h2>
              <p className='mt-4 max-w-md text-muted-foreground'>
                Feel free to drop a message for any inquiries or collaborations.
              </p>
            </div>

            {/* Kanan: Form */}
            <Card
              /* Card dengan aura gradasi ungu-biru + glassy */
              className='
relative z-10 overflow-hidden p-0 border-0 bg-transparent
'
            >
              <div
                className="
relative rounded-2xl border border-white/10 bg-[#0A0F1A]/85
backdrop-blur-xl p-6 md:p-8
shadow-[0_10px_40px_-12px_rgba(99,102,241,0.45)]
before:content-[''] before:absolute before:inset-0 before:-z-10
before:bg-[radial-gradient(95%_80%_at_85%_115%,rgba(168,85,247,0.35)_0%,rgba(59,130,246,0.18)_45%,transparent_65%)]
"
              >
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className='space-y-5'
                    noValidate
                  >
                    <FormField
                      control={form.control}
                      name='name'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className='text-white/90'>Name</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              autoComplete='name'
                              placeholder='Your full name'
                              className='
bg-[#0F1424] text-white placeholder:text-white/40
border-white/10 focus-visible:border-transparent
focus-visible:ring-2 focus-visible:ring-violet-500/60
'
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='email'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className='text-white/90'>Email</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type='email'
                              autoComplete='email'
                              placeholder='you@example.com'
                              className='
bg-[#0F1424] text-white placeholder:text-white/40
border-white/10 focus-visible:border-transparent
focus-visible:ring-2 focus-visible:ring-violet-500/60
'
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='message'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className='text-white/90'>
                            Message
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              rows={5}
                              placeholder='Write your message...'
                              spellCheck={false}
                              autoCorrect='off'
                              autoCapitalize='none'
                              data-grammarly='false'
                              className='
bg-[#0F1424] text-white placeholder:text-white/40
border-white/10 focus-visible:border-transparent
focus-visible:ring-2 focus-visible:ring-violet-500/60
resize-none
'
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type='submit'
                      disabled={isSubmitting}
                      className='
w-full text-white
bg-gradient-to-r from-pink-500 via-fuchsia-500 to-indigo-600
hover:from-pink-400 hover:via-fuchsia-500 hover:to-indigo-500
shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_12px_36px_-10px_rgba(99,102,241,0.75)]
disabled:opacity-60 disabled:cursor-not-allowed
'
                    >
                      {isSubmitting ? 'Sending…' : 'Send'}
                    </Button>
                  </form>
                </Form>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal Success / Error */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle>
              {modalType === 'success' ? 'Message Sent' : 'Failed Send Message'}
            </DialogTitle>
            <DialogDescription asChild>
              <div className='mt-4 flex flex-col items-center text-center'>
                <Image
                  src={
                    modalType === 'success'
                      ? '/Images/success.png' // ganti dengan nama file success Anda
                      : '/Images/failur.png' // ganti dengan nama file error Anda
                  }
                  alt={
                    modalType === 'success'
                      ? 'success illustration'
                      : 'error illustration'
                  }
                  width={220}
                  height={220}
                  className='h-auto w-[180px] md:w-[220px]'
                  priority
                />
                <p className='mt-4 text-sm text-muted-foreground'>{modalMsg}</p>
                <Button className='mt-6' onClick={() => setModalOpen(false)}>
                  Try Again
                </Button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
}
