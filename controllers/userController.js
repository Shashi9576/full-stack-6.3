import User from '../models/User.js';

// Create sample users
export const createUsers = async (req, res) => {
  try {
    const users = await User.insertMany(req.body.users);
    res.status(201).json({ message: 'Users created', users });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Transfer amount from one user to another
export const transferAmount = async (req, res) => {
  try {
    const { fromUserId, toUserId, amount } = req.body;

    const sender = await User.findById(fromUserId);
    const receiver = await User.findById(toUserId);

    if (!sender || !receiver) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (sender.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    res.status(200).json({
      message: `Transferred $${amount} from ${sender.name} to ${receiver.name}.`,
      senderBalance: sender.balance,
      receiverBalance: receiver.balance
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};