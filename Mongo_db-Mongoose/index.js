const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post')

async function main() {
    await mongoose.connect('mongodb://localhost:27017/my_database');
    //console.log("connexion ok");

    // const user1 = new User({
    //     email: 'jean@example.org',
    //     firstname: 'jean',
    //     lastname: 'dupont',
    //     age: 38
    // });

    // //await user1.save();

    // const user2 = await User.create({
    //     email: 'alice@example.org',
    //     firstname: 'Alice',
    //     age: 27
    // });

   // await user2.save();

    // recuperation des auteurs
    const jean = await User.findOne({
        firstname: 'jean',
    });

    const alice = await User.findOne({
        firstname: 'alice',
    });

    // creation des posts
    await Post.create({
        title: "Nouvelle version node js",
        content: "...",
        status: "PUBLISHED",
        author: jean._id
    });

    // await Post.create({
    //     title: "Creation de formulaire php",
    //     content: "...",
    //     status: "DRAFT",
    //     author: jean._id
    // });
    

    //mongoose.disconnect();
}

main();