<script setup>
import { deleteGames, getGames, postGames } from "./Board";
</script>

<script>
export default {
  data() {
    return {
      games: [],
      newgames: {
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
      this.loadGames();
    },
    async deleteGames() {
      await deleteGames();
      this.loadGames();
    },
  },
  mounted() {
    this.loadGames();
  },
  computed() {},
};
</script>

<template>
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
        <td><button>Delete</button></td>
      </tr>
    </tbody>
  </table>
  <form v-on:submit.prevent="createGames()">
    <label for="title">Title</label>
    <input v-model="this.newgames.title" type="" name="title" />

    <label for="category">Category</label>
    <input v-model="this.newgames.category" type="" name="category" />

    <label for="image">img url</label>
    <input v-model="this.newgames.image" type="" name="image" />

    <label for="isAvailable">Is Available</label>
    <input v-model="this.newgames.isAvailable" type="" name="isAvailable" />

    <button type="submit">submit</button>
  </form>
</template>
