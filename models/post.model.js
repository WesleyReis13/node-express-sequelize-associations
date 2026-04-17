module.exports = (sequelize, DataTypes) => {
    return sequelize.define('Post', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        titile: DataTypes.STRING,
        content: DataTypes.TEXT,
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });
}