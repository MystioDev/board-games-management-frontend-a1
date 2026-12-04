<script setup>
import { deleteGames, getGames, postGames } from "./Board";
</script>

<script>
export default {
  data() {
    return {
      games: [],
      newGame: {
        title: "",
        category: "",
        image: "",
        isAvailable: false,
      },
    };
  },
  methods: {
    async loadGames() {
      this.games = await getGames();
    },
    async createGames() {
      await postGames(this.newGame);
      await this.loadGames();
    },
    async removeGames(id) {
      await deleteGames(id);
      await this.loadGames();
    },
  },
  mounted() {
    this.loadGames();
  },
  computed: {
    countAllGames() {
      return this.games.length;
    },
    countAvailavbleGames() {
      let count = 0;
      for (const game of this.games) {
        if (game.isAvailable) count++;
      }
      return count;
    },
  },
};
</script>

<template>
  <header class="flex content-center justify-between">
    <div class="flex">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-6 h-6 text-white bg-amber-500 p-1 rounded-md m-4 shadow"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
      <div>
        <h2 class="my-auto font-extrabold text-2xl">Társasjáték Klub</h2>
        <p class="text-slate-500 text-xs">
          Kölcsönözhető és játszható társasjátékok nyilvántartása
        </p>
      </div>
    </div>
    <div class="flex w-70 h-fit">
      <div
        class="uppercase border flex p-3 m-2 rounded-xl shadow border-slate-400 text-slate-600 text-sm"
      >
        <span>összes játék {{ countAllGames }}</span>
      </div>
      <div
        class="uppercase border flex p-3 m-2 rounded-xl shadow border-amber-400 text-amber-600 text-sm bg-amber-100"
      >
        <span>Elérhető {{ countAvailavbleGames }}</span>
      </div>
    </div>
  </header>
  <form
    v-on:submit.prevent="createGames"
    class="border flex flex-col p-6 rounded-3xl border-slate-400 bg-white"
  >
    <h2 class="font-bold">Új társasjáték felvétele</h2>
    <p class="text-slate-500 text-xs">
      Add meg az új játék adatait a klub gyűjteményéhez.
    </p>
    <div class="flex w-full justify-evenly mt-3 gap-3">
      <div class="flex flex-col w-full">
        <label for="title" class="uppercase text-slate-700 text-xs font-bold"
          >játék címe</label
        >
        <input
          v-model="newGame.title"
          type="text"
          class="w-full outline-none border p-2 rounded-xl"
          name="title"
          placeholder="pl. Ticket to Ride"
        />
      </div>
      <div class="flex flex-col w-full">
        <label for="category" class="uppercase text-slate-700 text-xs font-bold"
          >Kategória
        </label>
        <input
          v-model="newGame.category"
          type="text"
          class="w-full outline-none border p-2 rounded-xl"
          name="category"
          placeholder="pl. Családi"
        />
      </div>
      <div class="flex flex-col w-full">
        <label for="image" class="uppercase text-slate-700 text-xs font-bold">
          Borítókép URL címe
        </label>
        <input
          v-model="newGame.image"
          type="text"
          class="w-full outline-none border p-2 rounded-xl"
          name="image"
          placeholder="https://placehold.co/150x150/..."
        />
      </div>
    </div>
    <hr class="my-2 text-slate-100" />
    <div class="flex">
      <div class="w-full">
        <input class="mr-3"
          v-model="newGame.isAvailable"
          type="checkbox"
          name="isAvailable"
        />
        <label for="isAvailable">Jelenleg elérhető / kölcsönözhető</label>
      </div>

      <button type="submit" class="border m-auto rounded "">submit</button>
    </div>
  </form>
  <table>
    <thead>
      <tr>
        <th>id</th>
        <th>title</th>
        <th>category</th>
        <th>image</th>
        <th>is Available</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="game in games">
        <td>{{ game.id }}</td>
        <td>{{ game.title }}</td>
        <td>{{ game.category }}</td>
        <td><img :src="game.image" :alt="game.name" /></td>
        <td>{{ game.isAvailable }}</td>
        <td><button @click="removeGames(game.id)">Delete</button></td>
      </tr>
    </tbody>
  </table>
</template>
