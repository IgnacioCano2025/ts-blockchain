const TSItem = artifacts.require('PowerUps');

module.exports = async (deployer) => {
    deployer.deploy(TSItem, '0xf04083e2DFF655bC532B1F007d899960efc0A20E');
};
