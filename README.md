# The Alchemy of a Year

*A private, reflective year-in-review experience beyond the numbers.*

**[Try the app](https://aimaraqvo.github.io/the-alchemy-of-a-year/)**

Free to use. No account. No tracking by the app. Available in English and Spanish.

![The Alchemy of a Year welcome screen](docs/welcome.webp)

## About the project

You lived a whole year. Pieces of it found their way onto LinkedIn. Somewhere between your posts and comments, there’s a story waiting to be told.

Numbers can tell us how often we posted, commented or made new connections. But they cannot tell us what those experiences meant to us, how our interests evolved, or what we discovered about ourselves along the way. And much of what we lived never made it onto the platform.

The idea began with a year-in-review app shared within the WAIA community. It raised a question: what if, instead of simply creating another LinkedIn Wrapped, we used a year of activity on a digital platform to help people discover their own narrative?

That question took us back to The Alchemy of the Self, a guide developed by Gnomai Lab to accompany people on a journey of self-discovery and translate their own essence into an authentic personal narrative. The process begins with introspection, connecting experiences, values and aspirations rather than providing a ready-made identity.

The Alchemy of a Year brings that same approach to a new starting point: the digital traces we leave throughout a year. Through guided reflection, you revisit your words and conversations, explore what mattered, find connections and give shape to a story in your own voice. The data is the starting point. You are the one who makes meaning from it.

## Design principles

- **Privacy by design** — your archive and reflections are processed locally on your device.
- **Free** — no fees, subscriptions or paid features.
- **No account required** — no registration or login to use the app.
- **No tracking** — the app uses no behavioral tracking or analytics.
- **Open source** — the software is available to inspect, use, modify and share under the AGPL v3 license.
- **Human agency** — you decide what matters, how to tell your story, and whether to share it.
- **Transparency** — activity counts, rule-based patterns, and your personal reflections are kept distinct.

## The journey

Six stations guide you from the traces you left behind to a story of your own:

1. **The traces I left** — revisit your activity and notice what surprises you.
2. **What mattered** — reflect on meaningful experiences and what they reveal about your values.
3. **How I showed up** — explore the themes and ways you participated in conversations.
4. **Connecting the dots** — discover connections between what matters to you and your activity.
5. **Becoming** — consider what you want to cultivate in yourself and contribute to others.
6. **My Story** — bring your reflections together. Move, edit, add or remove passages without changing your original notes. Preview your story as text or slides, copy it or save it as a PDF.

## Getting started

You can explore an example without using your own data.

1. Open LinkedIn and go to Settings & Privacy → Data privacy → Get a copy of your data. Request the larger archive.
2. Download the ZIP when LinkedIn makes it available. Keep it private and do not unzip it.
3. Open The Alchemy of a Year, select Begin my reflection, and choose your ZIP. Select the year you want to revisit and follow the stations at your own pace.
4. When your story is ready, review the preview. If you wish, copy your text or use Save as PDF. Nothing is posted automatically.

LinkedIn data export: https://www.linkedin.com/mypreferences/d/download-my-data

## Privacy & technology

The app is built with HTML, CSS and JavaScript and hosted on GitHub Pages. It opens your LinkedIn ZIP in your browser; your archive and reflections are not sent to a server for processing.

It reads only supported fields from four files: Shares.csv (post dates and text), Comments.csv (comment dates and text), Reactions.csv (dates and types), and Connections.csv (connection dates). Private messages are not read, and contact names and email fields are ignored.

Patterns are identified using predefined categories and simple English and Spanish language rules, not generative AI. These rules may miss context, irony or unfamiliar topics. They offer starting points for reflection, not conclusions about you. Your own writing is not automatically translated.

Automatic saving is off by default. You can opt in to local browser storage (IndexedDB), download or restore a private JSON backup, or erase the saved reflection. Avoid saving on shared devices. Keep your ZIP and backups private; review your PDF before sharing.

Currently, the app uses no analytics or external AI services. GitHub Pages may record visits as part of its hosting infrastructure. Links to LinkedIn open an external website.

### Optional feedback

You can complete all six stations and export your story without contacting Google. The feedback form connects to Google Apps Script only when you submit it. It sends your comment and the email address you choose to provide, along with a random request ID and a spam check. Your LinkedIn archive, reflection notes, backup and PDF stay out of the submission.

The [feedback script](https://github.com/aimaraqvo/the-alchemy-of-a-year/blob/eb8efd1671ed584e91c202477aa1ad30d470cb48/prueba/feedback/Code.gs) emails your message to Gnomai Lab. It has permission to send mail only. The message is stored in Gnomai’s mailbox. The script temporarily caches request IDs and counters to reduce duplicate submissions and spam. The app keeps feedback out of your PDF and private backup.

## Built through human–AI collaboration

I didn't want AI to develop an application for me. I wanted to be able to develop one with AI, integrating a capability I had never had before.

This project was created through human–AI collaboration. The narrative methodology, creative direction and ethical commitments shaped the development process. We explored an AI companion for the reflective experience but chose not to include one in this version, considering privacy, accessibility and technical constraints.

**AI helped build the app. It does not write your story.**

## Credits & acknowledgments

Created and maintained by Aimara García Cabezas (aimaraqvo). Based on The Alchemy of the Self by Gnomai Lab, and inspired by an experience shared within the Women Applying IA community.

The Alchemy of a Year is an independent project, not affiliated with LinkedIn.

## Feedback & contributions

This is a first version, and feedback is welcome. What surprised you? What helped you discover something about your year? What felt confusing or could be simpler?

**To write privately to Gnomai Lab**, go to the end of **My Story** and select **Share your thoughts** (**Mi historia → Comparte tu experiencia** in Spanish). Enter your comment, add your email only if you’d like a reply, and select **Send feedback**. You can also use the form in the [fictional example](https://aimaraqvo.github.io/the-alchemy-of-a-year/huellas/?lang=en) without importing any LinkedIn data.

**To report a bug or suggest an improvement publicly**, open a [GitHub issue](https://github.com/aimaraqvo/the-alchemy-of-a-year/issues).

Please never include your LinkedIn archive, private backup, or personal reflections in a public issue.

## What comes next

How this project evolves will depend on how it is received and what we learn from the people who use it. Among the possibilities we would like to explore are:

- Optional English translations of stories created in Spanish, so users can share their PDFs in either language while preserving their voice.
- More color palettes and visual customization options for the PDF.
- Optional AI-supported reflection, if we find a way to offer it without compromising privacy, free access, local processing, transparency or human agency.

These are possibilities, not commitments. Any future improvements will be guided by user feedback and the principles on which the app was built.

## License

The application’s original software is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0-only). See the [LICENSE](LICENSE) file for the full terms.

The software license does not grant trademark rights in Gnomai Lab or The Alchemy of a Year, including their names, logos and brand identity. Separate original works by Gnomai Lab, including The Alchemy of the Self guide and its independent materials, are not covered by this software license. This does not restrict the rights granted by the AGPL for the licensed software.

Third-party components, including the embedded font, remain subject to their respective licenses. Users retain their rights in their own original reflections and stories.
