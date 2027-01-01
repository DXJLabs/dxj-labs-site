<script setup lang="ts">
import { SITE } from "~/content/site";
</script>

<template>
  <footer>
    <div class="ft-top">
      <div class="a">
        <span>{{ SITE.footerTagline }}</span>
      </div>
      <div class="b">
        <div>
          <NuxtLink class="ft-logo" to="/">
            <img src="/images/dxj-mark.svg" alt="" width="48" height="48" />
            <span>{{ SITE.name }}</span>
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="wrap ft-m">
      <NuxtLink class="ft-logo" to="/">
        <img
          src="/images/dxj-mark.svg"
          alt=""
          width="40"
          height="40"
          style="width: 40px; height: 40px"
        />
        <span>{{ SITE.name }}</span>
      </NuxtLink>
      <span>{{ SITE.footerTagline }}</span>
    </div>

    <div class="wrap ft-cols">
      <div>
        <h4>Studio</h4>
        <ul>
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/#products">Products</NuxtLink></li>
          <li><NuxtLink to="/about">About</NuxtLink></li>
          <li><NuxtLink to="/office-ai">OfficeAI</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h4>Products</h4>
        <ul>
          <li><NuxtLink to="/products/growhaven">Growhaven</NuxtLink></li>
          <li><NuxtLink to="/products/vinss">Vinss</NuxtLink></li>
          <li>
            <a href="https://growhaven-pi.vercel.app" target="_blank" rel="noopener">
              growhaven-pi.vercel.app ↗
            </a>
          </li>
          <li>
            <a href="https://vinss-nu.vercel.app" target="_blank" rel="noopener">
              vinss-nu.vercel.app ↗
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h4>More products</h4>
        <ul>
          <li>
            <a href="https://carel-protocol.vercel.app" target="_blank" rel="noopener"> Carel ↗ </a>
          </li>
          <li>
            <a href="https://rwai-theta.vercel.app" target="_blank" rel="noopener"> RWAI ↗ </a>
          </li>
          <li><NuxtLink to="/#products">ChainEstate</NuxtLink></li>
          <li>AEGIS · Soon</li>
        </ul>
      </div>

      <div>
        <h4>Contact</h4>
        <ul>
          <li>
            <a :href="SITE.githubOrgUrl" target="_blank" rel="noopener">
              {{ SITE.githubOrgLabel }} ↗
            </a>
          </li>
          <li>
            <a :href="SITE.githubFounderUrl" target="_blank" rel="noopener">
              {{ SITE.githubFounderLabel }} ↗
            </a>
          </li>
          <li>{{ SITE.footerEmailStatus }}</li>
        </ul>
      </div>
    </div>

    <div class="wrap">
      <div class="ft-bot">
        <span>{{ SITE.copyright }}</span>
        <span>{{ SITE.officeStatus }}</span>
      </div>
    </div>
  </footer>
</template>
