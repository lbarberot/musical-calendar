<template>
  <div id="global" class="page-dashboard">
    <main class="main">
      <div class="main-top">
        <h1 class="main-title">Dashboard</h1>
      </div>

      <div class="main-content">
        <div class="glass">
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Saepe cum
            facilis odit, at aut maiores pariatur. Itaque id dicta iste ullam
            reprehenderit quod in nam amet sit dolorem explicabo necessitatibus
            enim nesciunt, repudiandae accusantium! Maxime soluta nisi
            laboriosam. Facilis qui exercitationem quo molestiae unde aliquam
            eveniet, reprehenderit ab sit perferendis molestias doloribus quas
            quaerat suscipit quos, voluptas delectus corrupti. Similique dolorum
            hic odit sed reprehenderit aperiam ex, ratione quo, repellat iste ad
            molestiae. Quas incidunt sunt, possimus esse laborum iste voluptatum
            quidem exercitationem laudantium, amet tempora, blanditiis et? Illum
            a eligendi hic quam, placeat eos veniam obcaecati reiciendis ducimus
            eius.
          </p>
        </div>

        <div class="flex">
          <section>
            <h2>Espace personnel</h2>
            <nav>
              <ul>
                <li class="primary">
                  <nuxtLink to="/">
                    <Icon icon="music-notes-bold-duotone" />
                    <span>Gérer mes musiques</span>
                  </nuxtLink>
                </li>
                <li class="secondary">
                  <nuxtLink to="/">
                    <Icon icon="bookmark-bold-duotone" />
                    <span>Gérer mes favoris</span>
                  </nuxtLink>
                </li>
                <li class="third">
                  <nuxtLink to="/">
                    <Icon icon="user-id-bold-duotone" />
                    <span>Gérer mon profil</span>
                  </nuxtLink>
                </li>
              </ul>
            </nav>
          </section>

          <section>
            <h2>Autre</h2>
            <nav>
              <ul>
                <li>
                  <nuxtLink to="/">
                    <Icon icon="calendar-mark-bold-duotone" />
                    <span>Musiques du jour</span>
                  </nuxtLink>
                </li>
                <li>
                  <nuxtLink to="/">
                    <Icon icon="calendar-bold-duotone" />
                    <span>Calendrier</span>
                  </nuxtLink>
                </li>
                <li>
                  <nuxtLink to="/">
                    <Icon icon="users-group-rounded-bold-duotone" />
                    <span>Participants</span>
                  </nuxtLink>
                </li>
                <li>
                  <nuxtLink to="/">
                    <Icon icon="user-id-bold-duotone" />
                    <span>FAQ</span>
                  </nuxtLink>
                </li>
                <li>
                  <nuxtLink to="/">
                    <Icon icon="bug-bold-duotone" />
                    <span>Reporter un bugg</span>
                  </nuxtLink>
                </li>
                <li>
                  <nuxtLink to="/">
                    <Icon icon="power-bold-duotone" />
                    <span>Se déconnecter</span>
                  </nuxtLink>
                </li>
              </ul>
            </nav>
          </section>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useGlobalStore } from "~/stores/GlobalStore";

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const store = useGlobalStore();
const { currentDay, totalDays } = storeToRefs(store);

// ---------------------------- //
// ---------- GLOBAL ---------- //
// ---------------------------- //

useHead({
  htmlAttrs: {
    id: "dashboard",
  },
});

// ---------------------------- //
// ---------- LAYOUT ---------- //
// ---------------------------- //

const dayClass = (day: number) => {
  if (day > currentDay.value) return "--disabled";
  if (day === currentDay.value) return "--current-day";
};

const layout = ref("--grid");
const changeLayout = () => {
  if (layout.value === "--grid") {
    layout.value = "--list";
  } else {
    layout.value = "--grid";
  }
};
</script>
