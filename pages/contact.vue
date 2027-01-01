<script setup lang="ts">
import { SITE } from "~/content/site";

usePageSeo({
  title: "Contact — DXJ Labs",
  description:
    "Partnerships, product questions, or feedback on Growhaven and Vinss — start a conversation with DXJ Labs.",
  path: "/contact",
});

const name = ref("");
const email = ref("");
const topic = ref("Partnership");
const message = ref("");
const note = ref(`Preview — the form is not connected yet. Please email ${SITE.email} for now.`);

function onSubmit(): void {
  note.value = `Preview — nothing was sent. The form is not connected yet; please email ${SITE.email} for now.`;
}
</script>

<template>
  <main class="view page">
    <div class="wrap phead">
      <span class="eyebrow">Contact</span>
      <UiWordReveal as="h1">Start a conversation</UiWordReveal>
      <p class="sub">
        Partnerships, product questions, or feedback on Growhaven and Vinss — tell us what you're
        working on.
      </p>
    </div>

    <div class="wrap contact-grid">
      <form class="f" @submit.prevent="onSubmit">
        <div class="field">
          <label for="cName">Name</label>
          <input id="cName" v-model="name" autocomplete="off" />
        </div>
        <div class="field">
          <label for="cEmail">Email</label>
          <input id="cEmail" v-model="email" type="email" autocomplete="off" />
        </div>
        <div class="field">
          <label for="cTopic">Topic</label>
          <select id="cTopic" v-model="topic">
            <option>Partnership</option>
            <option>Product feedback</option>
            <option>Investment</option>
            <option>Other</option>
          </select>
        </div>
        <div class="field">
          <label for="cMsg">Message</label>
          <textarea id="cMsg" v-model="message" placeholder="What would you like to talk about?" />
        </div>
        <button class="btn" type="submit" style="align-self: flex-start">Send message</button>
        <p class="note">{{ note }}</p>
      </form>

      <div class="side">
        <div>
          <div class="k">GitHub</div>
          <a class="tl" :href="SITE.githubOrgUrl" target="_blank" rel="noopener">
            {{ SITE.githubOrgLabel }} <span class="ar">↗</span>
          </a>
        </div>
        <div>
          <div class="k">Email</div>
          <a class="tl" :href="SITE.emailHref">{{ SITE.email }}</a>
        </div>
        <div>
          <div class="k">Studio</div>
          <p>{{ SITE.fullName }}</p>
          <small>{{ SITE.eyebrow }}</small>
        </div>
      </div>
    </div>
  </main>
</template>
