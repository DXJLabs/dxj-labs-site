<script setup lang="ts">
import {
  APPROVAL_QUEUE,
  formatUsd,
  INVESTOR_METRICS,
  LEDGER_BREAKDOWN,
  LEDGER_ENTRIES,
  LEDGER_TOTAL_USD,
  OFFICE_AI_TABS,
  PLANNED_ROLES,
  PRESET_QUESTIONS,
  SAMPLE_ISSUES,
  type OfficeAiTabKey,
} from "~/content/officeAi";

interface QaMessage {
  kind: "q" | "a";
  text: string;
  source?: string;
}

interface TriageResponse {
  product: "Growhaven" | "Vinss";
  category: "Bug" | "Question" | "Idea";
  personalData: "Removed";
  mode: "preview";
}

interface QaResponse {
  answer: string;
  source: string;
  mode: "preview";
}

const props = defineProps<{
  activeTab: OfficeAiTabKey;
}>();

const router = useRouter();

function selectTab(tab: OfficeAiTabKey): void {
  const target = tab === "overview" ? "/office-ai" : `/office-ai/${tab}`;
  router.push(target);
}

// Investor Q&A state (calls /api/office-ai/qa)
const thread = ref<QaMessage[]>([]);
const questionInput = ref("");
const asking = ref(false);

async function askQuestion(raw: string): Promise<void> {
  const q = raw.trim();
  if (!q || asking.value) return;
  asking.value = true;
  thread.value.push({ kind: "q", text: q });
  try {
    const res = await $fetch<QaResponse>("/api/office-ai/qa", {
      method: "POST",
      body: { question: q },
    });
    thread.value.push({ kind: "a", text: res.answer, source: res.source });
  } catch {
    thread.value.push({
      kind: "a",
      text: "Preview endpoint unavailable right now.",
      source: "Preview — fallback",
    });
  } finally {
    asking.value = false;
  }
}

async function onAskSubmit(): Promise<void> {
  const q = questionInput.value;
  questionInput.value = "";
  await askQuestion(q);
}

// Feedback intake state (calls /api/office-ai/feedback)
const fbProduct = ref<"Growhaven" | "Vinss">("Growhaven");
const fbText = ref("");
const fbResult = ref<TriageResponse | null>(null);
const submittingFb = ref(false);

async function onFeedbackSubmit(): Promise<void> {
  if (submittingFb.value) return;
  submittingFb.value = true;
  try {
    fbResult.value = await $fetch<TriageResponse>("/api/office-ai/feedback", {
      method: "POST",
      body: { product: fbProduct.value, text: fbText.value },
    });
  } finally {
    submittingFb.value = false;
  }
}

// Console approval demo state
const decisions = reactive<Record<string, string>>({});

function setDecision(id: string, action: string): void {
  decisions[id] = `${action} · demo only, not saved`;
}
</script>

<template>
  <main class="view page">
    <div class="wrap phead">
      <span class="eyebrow">Internal workspace · In build</span>
      <UiWordReveal as="h1">OfficeAI</UiWordReveal>
      <p class="sub">
        Post-launch AI operations for the studio's products: organizing on-chain metrics, user
        feedback and grant research.
      </p>
    </div>

    <div class="wrap">
      <div class="tabs" role="tablist" aria-label="OfficeAI sections">
        <button
          v-for="tab in OFFICE_AI_TABS"
          :key="tab.key"
          type="button"
          role="tab"
          :aria-selected="props.activeTab === tab.key"
          :class="{ on: props.activeTab === tab.key }"
          @click="selectTab(tab.key)"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <div class="wrap oa">
      <!-- Overview / Roles -->
      <div
        v-show="props.activeTab === 'overview'"
        class="oaview"
        :class="{ on: props.activeTab === 'overview' }"
      >
        <UiWordReveal as="h2">Planned roles</UiWordReveal>
        <p class="intro">
          Four AI roles are planned for OfficeAI. Each is in build, and its output is reviewed by a
          person before it is used.
        </p>
        <div class="roles">
          <div v-for="role in PLANNED_ROLES" :key="role.number" class="role">
            <span class="n">{{ role.number }}</span>
            <b>{{ role.name }}</b>
            <p>{{ role.description }}</p>
            <span class="st">{{ role.status }}</span>
          </div>
        </div>
      </div>

      <!-- Investor Metrics & Q&A -->
      <div
        v-show="props.activeTab === 'metrics'"
        class="oaview"
        :class="{ on: props.activeTab === 'metrics' }"
      >
        <UiWordReveal as="h2">Investor metrics</UiWordReveal>
        <p class="intro">
          Figures read from public test networks, labeled with the network they were recorded on.
        </p>

        <div v-for="group in INVESTOR_METRICS" :key="group.name" class="mgroup">
          <div class="who">
            <h3>{{ group.name }}</h3>
            <p>{{ group.subtitle }}</p>
            <a class="tl" style="font-size: 16px" :href="group.url" target="_blank" rel="noopener">
              {{ group.host }} <span class="ar">↗</span>
            </a>
          </div>
          <div>
            <div v-for="net in group.networks" :key="net.network" class="mnet">
              <div class="nh">
                <b>{{ net.network }}</b>
                <span v-if="net.period">{{ net.period }}</span>
              </div>
              <div class="mstats">
                <div v-for="stat in net.stats" :key="stat.label">
                  <b :class="{ sm: stat.small }"><UiCountUp :value="stat.value" /></b>
                  <span>{{ stat.label }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="qa">
          <div>
            <span class="lab"> Preview — static responses until live agents launch </span>
            <h3>Ask about the metrics</h3>
            <p class="muted">Answers use the public figures above and name their source.</p>
            <div class="presets">
              <button
                v-for="preset in PRESET_QUESTIONS"
                :key="preset"
                type="button"
                @click="askQuestion(preset)"
              >
                {{ preset }}
              </button>
            </div>
          </div>

          <div>
            <div class="thread">
              <div v-if="!thread.length" class="empty">Pick a question or type your own.</div>
              <div v-for="(msg, idx) in thread" :key="idx" class="msg" :class="msg.kind">
                {{ msg.text }}
                <span v-if="msg.source" class="src">{{ msg.source }}</span>
              </div>
            </div>

            <form class="ask" @submit.prevent="onAskSubmit">
              <input
                v-model="questionInput"
                placeholder="Ask about Growhaven or Vinss…"
                autocomplete="off"
                aria-label="Ask about Growhaven or Vinss"
              />
              <button type="submit" aria-label="Send" :disabled="asking">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path
                    d="M9 15V3M4 8l5-5 5 5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- Feedback Intake -->
      <div
        v-show="props.activeTab === 'feedback'"
        class="oaview"
        :class="{ on: props.activeTab === 'feedback' }"
      >
        <UiWordReveal as="h2">Feedback intake</UiWordReveal>
        <p class="intro">
          Product feedback for Growhaven and Vinss, triaged into issues for the team to review.
        </p>
        <span class="lab">Preview — simulated triage</span>
        <div class="fbgrid">
          <div class="col">
            <form @submit.prevent="onFeedbackSubmit">
              <div class="field">
                <label for="fbProduct">Product</label>
                <select id="fbProduct" v-model="fbProduct">
                  <option value="Growhaven">Growhaven</option>
                  <option value="Vinss">Vinss</option>
                </select>
              </div>
              <div class="field">
                <label for="fbText">Your feedback</label>
                <textarea
                  id="fbText"
                  v-model="fbText"
                  placeholder="What happened, or what would you like to see?"
                />
              </div>
              <button
                class="btn sm"
                type="submit"
                style="align-self: flex-start"
                :disabled="submittingFb"
              >
                Submit feedback
              </button>
            </form>

            <div v-if="fbResult" class="result">
              <span class="lab">Preview — simulated triage</span>
              <div class="rg">
                <div>
                  <span>Product</span>
                  <b>{{ fbResult.product }}</b>
                </div>
                <div>
                  <span>Category</span>
                  <b>{{ fbResult.category }}</b>
                </div>
                <div>
                  <span>Personal data</span>
                  <b>{{ fbResult.personalData }}</b>
                </div>
              </div>
            </div>
          </div>

          <div class="col">
            <h3>Sample triaged issues</h3>
            <span class="lab">Sample — preview</span>
            <div style="margin-top: 16px">
              <div v-for="issue in SAMPLE_ISSUES" :key="issue.id" class="issue">
                <span class="id">{{ issue.id }}</span>
                <div>
                  {{ issue.title }}
                  <small>{{ issue.meta }}</small>
                </div>
                <span class="s">{{ issue.status }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Work Ledger -->
      <div
        v-show="props.activeTab === 'ledger'"
        class="oaview"
        :class="{ on: props.activeTab === 'ledger' }"
      >
        <UiWordReveal as="h2">Work ledger</UiWordReveal>
        <p class="intro">
          A record of AI work: which role did it, which model ran it, and what it cost. Live runs
          haven't executed yet, so the rows below are sample entries.
        </p>
        <div class="spend">
          <div>
            <div class="k">Sample total · {{ LEDGER_ENTRIES.length }} entries</div>
            <div class="big">
              {{ formatUsd(LEDGER_TOTAL_USD) }}
              <span>{{ LEDGER_BREAKDOWN }}</span>
            </div>
          </div>
          <span class="lab">Sample — preview</span>
        </div>

        <div class="tscroll" tabindex="0" role="region" aria-label="Sample work ledger">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Role</th>
                <th>Action</th>
                <th>Model</th>
                <th class="r">Tokens</th>
                <th class="r">Cost</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in LEDGER_ENTRIES" :key="row.role + row.action">
                <td>{{ row.date }}</td>
                <td>
                  {{ row.role }}
                  <small>{{ row.scope }}</small>
                </td>
                <td>{{ row.action }}</td>
                <td>{{ row.model }}</td>
                <td class="r">{{ row.tokens }}</td>
                <td class="r">{{ formatUsd(row.costUsd) }}</td>
                <td>{{ row.status }}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="5">Total (sample)</td>
                <td class="r">{{ formatUsd(LEDGER_TOTAL_USD) }}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <!-- Console -->
      <div
        v-show="props.activeTab === 'console'"
        class="oaview"
        :class="{ on: props.activeTab === 'console' }"
      >
        <UiWordReveal as="h2">Console</UiWordReveal>
        <p class="intro">
          The internal review queue where a person checks drafts before anything leaves the studio.
        </p>
        <span class="lab">Preview — demo only, decisions are not saved</span>
        <div class="queue">
          <div v-for="item in APPROVAL_QUEUE" :key="item.id" class="appr">
            <div class="k">
              <span>{{ item.scopeLabel }}</span>
              <span>{{ item.badge }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <div class="acts">
              <button class="btn" type="button" @click="setDecision(item.id, 'Approved')">
                Approve
              </button>
              <button
                class="quiet"
                type="button"
                @click="setDecision(item.id, 'Changes requested')"
              >
                Request changes
              </button>
            </div>
            <div class="state">{{ decisions[item.id] ?? "" }}</div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
