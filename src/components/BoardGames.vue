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
        <td><button @click="removeGames(game.id)">Delete</button></td>
      </tr>
    </tbody>
  </table>
  <form v-on:submit.prevent="createGames">
    <label for="title">Title</label>
    <input v-model="newGame.title" type="text" name="title" />

    <label for="category">Category</label>
    <input v-model="newGame.category" type="text" name="category" />

    <label for="image">img url</label>
    <input v-model="newGame.image" type="text" name="image" />

    <label for="isAvailable">Is Available</label>
    <input v-model="newGame.isAvailable" type="checkbox" name="isAvailable" />

    <button type="submit">submit</button>
  </form>
</template>
