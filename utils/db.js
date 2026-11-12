const mongoose = require('mongoose');

const urlDb = 'mongodb+srv://danieltorrecillasarriero_db_user:uikX2BEipT98zLql@cluster.zej0wzm.mongodb.net/proyecto-basico-express-movies?retryWrites=true&w=majority';

const connect = async () => {
    try {
        await mongoose.connect(urlDb, { useNewUrlParser: true, useUnifiedTopology: true});
        console.log(`Conected with db succesfully`);
    }catch(error) {
        console.log('Error to connect with db')
    };
}

module.exports = {
    connect
};