function getRandomRoom() {
    return Math.random().toString(36).substring(2, 15);
  }
  
  function base64Encode(str) {
    return Buffer.from(unescape(encodeURIComponent(str))).toString('base64');
  }
  
  function generateShareableLink(e, room) {
    if (e === "connectFour") {
      e = "connect4";
    }
   
    // &name=${base64Encode(name)
    return `https://buddyboardgames.com/${e}?room=${base64Encode(room)}`;
  }
  
  function makeGameLink( game, randomRoom) {
    const link = generateShareableLink(game, randomRoom);
    return { link, room: randomRoom };
  }
  
  module.exports = {
    getRandomRoom,
    base64Encode,
    generateShareableLink,
    makeGameLink
  };