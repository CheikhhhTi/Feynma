export const SUBJECTS = [
  {
    id: 'vlbi',
    title: 'Very Long Baseline Interferometry',
    field: 'Physics',
    category: 'Astrophysics',
    difficulty: 4,
    icon: '📡',
    shortDescription:
      'Using radio telescopes spread across continents — or even Earth itself — to create a virtual telescope the size of a planet.',
    conceptSummary: `Very Long Baseline Interferometry (VLBI) is a technique in radio astronomy where multiple radio telescopes, separated by thousands of kilometers, simultaneously observe the same cosmic object. By recording the exact time each telescope receives a signal and later combining those recordings, scientists can achieve angular resolutions far sharper than any single telescope could produce.

The key insight is borrowed from optics: the resolution of a telescope is limited by its aperture (diameter), not its collecting area. By treating two distant telescopes as the two ends of a single enormous "dish," VLBI achieves a resolution corresponding to a telescope the size of the distance between them — up to the diameter of Earth, or even larger with space-based antennas.

To make this work, each telescope records signals with atomic clock timestamps of extraordinary precision. The recordings are then shipped to a correlator — a supercomputer that searches for matching patterns in the two data streams. The tiny time delay between the signals reveals the direction of the source with incredible precision.

The most famous application of VLBI was the Event Horizon Telescope project, which produced the first-ever image of a black hole shadow in 2019. VLBI is also used to measure the tiny drift of tectonic plates, monitor Earth's rotation, and track spacecraft in deep space with centimeter accuracy.`,
    keyPoints: [
      'Multiple telescopes act as a single telescope the size of their separation',
      'Resolution improves with longer baselines, not with individual dish size',
      'Atomic clocks synchronize signal recordings across thousands of kilometers',
      'A correlator supercomputer combines the data to extract information',
      'Used to image the M87 black hole in 2019 (Event Horizon Telescope)',
      'Also measures continental drift and Earth orientation to millimeter precision',
    ],
    evaluationGuide:
      'The explanation must capture: (1) the basic idea that multiple telescopes work together like one giant telescope, (2) why the separation (baseline) matters for sharpness/resolution, (3) at least one real application. Good explanations will use analogies like two ears for direction-finding or two eyes for depth perception. Red flags: unexplained use of "interferometry", "baseline", "correlation", or "angular resolution" without defining them.',
  },
  {
    id: 'quantum-entanglement',
    title: 'Quantum Entanglement',
    field: 'Physics',
    category: 'Quantum Mechanics',
    difficulty: 5,
    icon: '🔗',
    shortDescription:
      'Two particles sharing a quantum connection so that measuring one instantly determines the state of the other, no matter the distance.',
    conceptSummary: `Quantum entanglement occurs when two or more particles interact in such a way that their quantum states cannot be described independently — they form a single quantum system. Once entangled, the particles remain correlated even when separated by vast distances. Measuring a property of one particle (like its spin) instantaneously determines the corresponding property of the other.

What makes entanglement strange is that before measurement, neither particle has a definite value — they exist in a superposition of possibilities. The act of measuring one particle collapses the joint quantum state and "decides" both outcomes simultaneously. Einstein famously called this "spooky action at a distance" and believed it implied quantum mechanics was incomplete.

John Bell formulated a set of inequalities in 1964 to test whether this correlation could be explained by classical "hidden variables" — some predetermined information the particles carry. Experiments, starting with Alain Aspect's work in 1982 and culminating in loophole-free tests in 2015, showed Bell's inequalities are violated, confirming that quantum mechanics really does involve non-local correlations.

Crucially, entanglement cannot be used to transmit information faster than light, because the measurement outcomes on each end are individually random — only by comparing both results (through a classical channel) do the correlations become apparent. Entanglement is, however, the resource that powers quantum cryptography and quantum computing.`,
    keyPoints: [
      'Entangled particles share one quantum state — they cannot be described independently',
      'Measuring one particle instantly determines the outcome for the other',
      'Before measurement, neither particle has a definite value (superposition)',
      'Bell tests have experimentally confirmed these correlations are genuinely non-local',
      'Cannot transmit information faster than light — results are locally random',
      'Powers quantum cryptography (QKD) and quantum computing',
    ],
    evaluationGuide:
      'The explanation must capture: (1) two particles connected so measuring one affects the other, (2) the correlation appears regardless of distance, (3) this is not classical correlation or pre-agreed outcomes. Good explanations use analogies like magic dice or correlated gloves. Red flags: claiming information travels faster than light, confusing entanglement with teleportation of matter, or treating it as classical correlation.',
  },
  {
    id: 'hawking-radiation',
    title: 'Hawking Radiation',
    field: 'Physics',
    category: 'Astrophysics',
    difficulty: 5,
    icon: '⚫',
    shortDescription:
      'Black holes slowly evaporate by emitting thermal radiation — a quantum effect that Stephen Hawking predicted in 1974.',
    conceptSummary: `Hawking radiation is a theoretical prediction that black holes emit thermal radiation due to quantum effects near the event horizon, causing them to slowly lose mass and eventually evaporate. It was proposed by Stephen Hawking in 1974 by combining principles of quantum field theory with general relativity.

The mechanism can be understood through virtual particle pairs. In quantum field theory, the vacuum is not truly empty — pairs of virtual particles and antiparticles constantly pop into existence and annihilate. Near a black hole's event horizon, one particle of a pair can fall in while the other escapes. From the perspective of an outside observer, the black hole has emitted a real particle. The energy for this comes from the black hole's gravitational field, reducing its mass.

The radiation is thermal, meaning it has a specific temperature inversely proportional to the black hole's mass: smaller black holes are hotter and radiate faster. A stellar-mass black hole has a temperature of about 60 billionths of a Kelvin — far too cold to detect against the cosmic microwave background. Only theorized micro black holes (if they exist) would be hot enough to radiate detectably.

The full evaporation of a black hole raises the "information paradox": quantum mechanics says information cannot be destroyed, but an evaporating black hole appears to destroy all information about what fell in. Resolving this tension remains one of the deepest open problems in theoretical physics.`,
    keyPoints: [
      'Black holes emit thermal radiation and slowly evaporate due to quantum effects',
      'Virtual particle pairs near the event horizon: one escapes, one falls in',
      'Temperature is inversely proportional to mass — smaller black holes are hotter',
      'Energy comes from the black hole itself, reducing its mass over time',
      'Stellar-mass black holes are far too cold to detect with current technology',
      'Raises the unsolved "information paradox" — what happens to information?',
    ],
    evaluationGuide:
      'The explanation should capture: (1) black holes can shrink/evaporate, (2) this is a quantum effect at the edge of the black hole, (3) smaller black holes radiate faster/hotter. Good explanations explain the virtual particle analogy or the general idea without claiming to have a complete derivation. Red flags: saying matter physically "leaks" through the horizon, or confusing Hawking radiation with accretion disk emissions.',
  },
  {
    id: 'bose-einstein-condensate',
    title: 'Bose-Einstein Condensate',
    field: 'Physics',
    category: 'Quantum Mechanics',
    difficulty: 4,
    icon: '🧊',
    shortDescription:
      'A fifth state of matter where particles are cooled to near absolute zero and collapse into a single quantum state, behaving as one entity.',
    conceptSummary: `A Bose-Einstein Condensate (BEC) is a state of matter that forms when certain types of particles (bosons) are cooled to temperatures extremely close to absolute zero (−273.15 °C). At these temperatures, the particles lose their individual identities and collapse into the lowest energy quantum state, forming a single coherent quantum entity.

Normally, particles occupy a range of energy levels. But quantum mechanics tells us that identical bosons prefer to occupy the same state — this is known as Bose statistics, unlike fermions (like electrons) which obey the Pauli exclusion principle and must occupy different states. At ultra-cold temperatures, this preference becomes overwhelming: nearly all particles pile into the ground state.

The result is a macroscopic quantum object — a blob of thousands or millions of atoms that all behave as one. The condensate exhibits phenomena like superfluidity (flowing with zero viscosity) and interference patterns you'd expect from a single wave. It's quantum mechanics made visible at a human scale.

Einstein and Bose predicted this in 1925, but it wasn't created experimentally until 1995, when Eric Cornell and Carl Wieman cooled rubidium atoms to 170 nanokelvin using laser cooling and magnetic trapping — work that earned them the 2001 Nobel Prize. BECs are now a frontier tool for studying quantum physics, building precision sensors, and exploring exotic phenomena like superfluidity and quantum simulation.`,
    keyPoints: [
      'Bosons cooled near absolute zero collapse into the same lowest-energy quantum state',
      'Unlike fermions, bosons can all occupy the same state simultaneously',
      'The condensate behaves as a single quantum entity — a macroscopic quantum object',
      'Exhibits superfluidity: flows without friction or viscosity',
      'First created experimentally in 1995, predicted theoretically in 1925',
      'Used in precision measurement, quantum simulation, and fundamental physics research',
    ],
    evaluationGuide:
      'The explanation must capture: (1) extreme cooling brings particles together into one quantum state, (2) they lose individuality and act as one, (3) this produces strange properties like frictionless flow. Good explanations use analogies like soldiers marching in perfect sync. Red flags: confusing BEC with regular freezing/solidification, or confusing bosons with all particles.',
  },
  {
    id: 'crispr',
    title: 'CRISPR-Cas9 Gene Editing',
    field: 'Biology',
    category: 'Genetics',
    difficulty: 3,
    icon: '✂️',
    shortDescription:
      'A molecular "find and replace" tool that lets scientists edit the DNA of any living organism with extraordinary precision.',
    conceptSummary: `CRISPR-Cas9 is a gene-editing technology adapted from a natural defense mechanism found in bacteria. It consists of two components: a guide RNA (gRNA) that acts as a GPS system, leading the complex to a specific sequence in the genome, and the Cas9 protein, which acts as molecular scissors to cut the DNA at that exact location.

Bacteria originally developed CRISPR as an immune system. When a virus infects a bacterium, the bacterium can store a snippet of the viral DNA in its own genome as a "memory." If the same virus attacks again, the bacterium produces guide RNA matching the viral sequence. The Cas9 protein follows this guide, finds the matching sequence in the viral DNA, and cuts it — neutralizing the threat.

Scientists Jennifer Doudna and Emmanuelle Charpentier realized in 2012 that this system could be reprogrammed: by designing a custom guide RNA matching any DNA sequence you choose, you can direct Cas9 to cut at any point in any genome. When the cell repairs the cut, you can either disrupt a gene (knock it out) or insert new DNA at that exact location.

The implications are enormous. CRISPR has been used to create disease-resistant crops, develop new cancer therapies, potentially cure genetic diseases like sickle cell anemia, and engineer organisms for research. It's faster, cheaper, and more precise than previous gene-editing techniques, putting the ability to edit life's blueprint within reach of thousands of labs worldwide.`,
    keyPoints: [
      'Guide RNA acts as GPS — directs the system to a specific DNA sequence',
      'Cas9 protein cuts the DNA at the target location like molecular scissors',
      'Adapted from a natural bacterial immune system against viruses',
      'The cell\'s repair mechanism can disrupt or insert genes after the cut',
      'Dramatically cheaper and faster than previous gene editing methods',
      'Applications: disease treatment, crop improvement, research, diagnostics',
    ],
    evaluationGuide:
      'The explanation must capture: (1) a guide RNA finds a specific DNA location, (2) Cas9 cuts it, (3) you can then change the gene. Good explanations use "find and replace" or "GPS + scissors" analogies. Red flags: saying CRISPR directly inserts DNA without mentioning the cut-and-repair mechanism, or confusing guide RNA with the Cas9 protein.',
  },
  {
    id: 'protein-folding',
    title: 'The Protein Folding Problem',
    field: 'Biology',
    category: 'Biochemistry',
    difficulty: 4,
    icon: '🧬',
    shortDescription:
      'How a chain of amino acids spontaneously folds into a precise 3D shape — a shape that determines everything about what the protein does.',
    conceptSummary: `Proteins are the molecular machines of life — enzymes that catalyze reactions, structural components like collagen, and signaling molecules like insulin. A protein is essentially a long chain of amino acids, and its function is determined almost entirely by its three-dimensional shape. But how does a linear chain "know" how to fold into that precise shape?

This is the protein folding problem. A protein chain of 100 amino acids has an astronomically large number of possible conformations. If it sampled all of them randomly, it would take longer than the age of the universe to find the correct fold. Yet in reality, proteins fold in microseconds to milliseconds. This paradox, formulated by Cyrus Levinthal in 1969, drove decades of research into how proteins navigate folding so quickly.

The answer lies in the chemistry of the amino acids themselves. Hydrophobic (water-repelling) amino acids tend to cluster in the protein's interior away from water, while hydrophilic ones stay on the surface. This, combined with hydrogen bonds, van der Waals forces, and electrostatic interactions, creates an energy landscape that funnels the chain toward its lowest-energy, stable shape.

Predicting this final shape from the amino acid sequence alone was considered one of biology's grand challenges. In 2020, DeepMind's AlphaFold AI system solved it to near-experimental accuracy, a breakthrough that has accelerated drug discovery and our understanding of countless biological processes.`,
    keyPoints: [
      'A protein\'s 3D shape determines its biological function entirely',
      'Linear amino acid chain folds spontaneously into a precise 3D structure',
      'Levinthal\'s paradox: random search would be impossibly slow — folding must follow a pathway',
      'Hydrophobic collapse drives folding: water-repelling regions cluster in the core',
      'Energy landscape: chain follows a funnel toward the lowest-energy stable shape',
      'AlphaFold (DeepMind, 2020) solved the prediction problem using AI',
    ],
    evaluationGuide:
      'The explanation must capture: (1) proteins fold from a chain into a 3D shape that determines function, (2) this happens quickly despite huge number of possibilities, (3) chemistry of amino acids drives the folding. Good explanations use analogies like origami or a Rubik\'s cube that solves itself. Red flags: claiming DNA directly creates 3D structures (it codes amino acid sequences, not folding).',
  },
  {
    id: 'epigenetics',
    title: 'Epigenetics',
    field: 'Biology',
    category: 'Genetics',
    difficulty: 3,
    icon: '🎛️',
    shortDescription:
      'How genes get switched on or off without changing the DNA sequence — controlled by chemical tags that are influenced by environment and experience.',
    conceptSummary: `Epigenetics refers to changes in gene expression that do not involve alterations to the underlying DNA sequence. Think of DNA as the hardware of a computer: epigenetics is the software that decides which programs run and which stay dormant. The same genetic code can produce very different outcomes depending on which genes are expressed.

The most studied epigenetic mechanisms involve chemical modifications to DNA and to the histone proteins around which DNA is wrapped. DNA methylation — the addition of a methyl group to specific DNA regions — typically silences genes by making them physically inaccessible to the cell's transcription machinery. Histone modifications change how tightly DNA is packed: loosely packed DNA is accessible and expressed, tightly packed DNA is silenced.

These epigenetic marks are dynamic. They can be influenced by diet, stress, toxins, exercise, and even social environment. Some marks are erased and reset during reproduction, but others can persist across generations — a phenomenon called transgenerational epigenetic inheritance. For example, studies on the Dutch Hunger Winter of 1944-45 showed that nutritional stress affected the health of children and grandchildren of those who experienced famine.

Epigenetics explains why identical twins become more different over time despite sharing the same DNA, and why a single genome can produce 200 distinct cell types in the human body — neurons, muscle cells, and liver cells all carry identical DNA but express completely different genes.`,
    keyPoints: [
      'Epigenetics changes gene expression without altering the DNA sequence',
      'DNA methylation silences genes by blocking transcription',
      'Histone modification controls how tightly DNA is packed (accessible vs. silenced)',
      'Environmental factors (diet, stress, toxins) alter epigenetic marks',
      'Some marks can be inherited across generations',
      'Explains why identical twins diverge and how 200 cell types arise from one genome',
    ],
    evaluationGuide:
      'The explanation must capture: (1) genes can be switched on/off without changing DNA, (2) chemical tags on DNA or histones control this, (3) environment can alter these tags. Good analogies: light dimmers, software on the same hardware, sticky notes on a recipe book. Red flags: confusing epigenetics with mutation (DNA change), or claiming lifestyle changes rewrite DNA.',
  },
  {
    id: 'godels-theorems',
    title: "Gödel's Incompleteness Theorems",
    field: 'Mathematics',
    category: 'Logic',
    difficulty: 5,
    icon: '♾️',
    shortDescription:
      'Any sufficiently powerful mathematical system contains true statements that cannot be proven within that system — and cannot prove its own consistency.',
    conceptSummary: `In 1931, Kurt Gödel published two theorems that shook the foundations of mathematics. The First Incompleteness Theorem states that any consistent formal system powerful enough to describe basic arithmetic contains statements that are true but cannot be proven within that system. The Second states that such a system cannot prove its own consistency.

To prove this, Gödel invented a brilliant technique: he encoded mathematical statements as numbers, allowing mathematics to "talk about itself." He then constructed a mathematical analog of the Liar's Paradox: a statement that essentially says "This statement cannot be proven." If the system is consistent, it cannot prove this statement (otherwise it would be inconsistent), so the statement is true but unprovable.

This devastated Hilbert's Program — David Hilbert's early 20th-century project to place all of mathematics on a finite, complete, and consistent set of axioms. Gödel showed that completeness and consistency cannot coexist in any sufficiently expressive formal system.

Crucially, incompleteness doesn't mean mathematics is broken or useless. It means there are inherent limits to what any formal axiomatic system can capture. We can always extend our axioms to prove previously unprovable statements — but then new unprovable statements appear. No finite set of rules can ever fully capture all mathematical truth. The theorem has profound implications for computer science, through its connection to the Halting Problem, and for philosophy of mind, through debates about whether human reasoning transcends formal systems.`,
    keyPoints: [
      'Any consistent system powerful enough for arithmetic contains unprovable true statements',
      'No such system can prove its own consistency',
      'Gödel encoded statements as numbers so math could "talk about itself"',
      'The key construction is a self-referential statement: "This statement is unprovable"',
      'Refuted Hilbert\'s Program to fully axiomatize all mathematics',
      'Related to the Halting Problem in computer science (Turing)',
    ],
    evaluationGuide:
      'The explanation must capture: (1) there are true mathematical statements that cannot be proven, (2) no formal system can completely describe all mathematical truth, (3) this is not about human limitations but inherent logical limits. Good explanations reference the self-referential "unprovable" statement idea or Liar\'s paradox analogy. Red flags: saying mathematics is "wrong" or "broken", or claiming specific statements like the Riemann Hypothesis are unprovable.',
  },
  {
    id: 'fourier-transform',
    title: 'The Fourier Transform',
    field: 'Mathematics',
    category: 'Analysis',
    difficulty: 4,
    icon: '🌊',
    shortDescription:
      'A mathematical tool that decomposes any signal into the pure frequency components (sine waves) that make it up — translating between time and frequency domains.',
    conceptSummary: `The Fourier Transform is a mathematical operation that takes a signal (such as a sound wave, image, or electrical signal) and breaks it down into its constituent frequencies — the individual pure tones or oscillations that combine to produce the original signal. It converts a representation in the "time domain" (amplitude over time) to the "frequency domain" (which frequencies are present and at what strength).

The intuition comes from music: a chord played on a piano is a combination of multiple pure notes. If you recorded that chord as a waveform, it would look like a complicated squiggle. The Fourier Transform extracts the individual notes — their frequencies and amplitudes — from that squiggle. Running the transform in reverse (the inverse Fourier Transform) reconstructs the original chord perfectly.

Mathematically, the key insight due to Jean-Baptiste Joseph Fourier is that any periodic (repeating) signal can be represented as a sum of simple sine and cosine waves of different frequencies, amplitudes, and phases. Generalized to non-periodic functions, it applies to essentially any well-behaved signal.

The Fast Fourier Transform (FFT) algorithm, discovered by Cooley and Tukey in 1965, computes the Fourier Transform in O(n log n) instead of O(n²) operations, making it practical for digital systems. Today the Fourier Transform is everywhere: MP3 audio compression, JPEG image compression, noise cancellation headphones, MRI imaging, wireless communication (OFDM), and spectrum analysis.`,
    keyPoints: [
      'Decomposes a signal into its constituent frequency components',
      'Translates between time domain and frequency domain',
      'Any periodic signal is a sum of sine/cosine waves (Fourier\'s insight)',
      'The inverse transform perfectly reconstructs the original signal',
      'FFT algorithm makes it computationally practical (O(n log n))',
      'Applications: MP3, JPEG, MRI, noise cancellation, radio communications',
    ],
    evaluationGuide:
      'The explanation must capture: (1) breaking a complex signal into simple frequency components, (2) the music/chord analogy or similar, (3) at least one real application. Good explanations use the "decomposing a chord into individual notes" analogy or light through a prism. Red flags: confusing the Fourier Transform with just "averaging" a signal, or saying it "removes frequencies" rather than identifying them.',
  },
  {
    id: 'p-vs-np',
    title: 'The P vs NP Problem',
    field: 'Mathematics',
    category: 'Computational Complexity',
    difficulty: 5,
    icon: '🧩',
    shortDescription:
      "One of the great unsolved problems in mathematics: if checking a solution is easy, does that mean finding the solution must also be easy?",
    conceptSummary: `P vs NP is one of the seven Millennium Prize Problems, with a $1 million prize for solving it. It asks: is every problem whose solution can be quickly verified also solvable quickly? "Quickly" means in polynomial time — time that grows as n^k for some constant k as the problem size n grows, rather than exponentially.

P (Polynomial time) is the class of problems that can be solved efficiently. Sorting a list, finding the shortest path between two points, or multiplying numbers are all in P. NP (Nondeterministic Polynomial time) is the class of problems where, given a candidate solution, you can verify whether it's correct efficiently — even if finding the solution in the first place might take exponential time.

The classic example is the Traveling Salesman Problem: given a set of cities, find the shortest route visiting all of them. Given a specific route, checking its total distance is trivial. But finding the optimal route requires checking an exponentially growing number of permutations. This problem is NP-complete — among the hardest in NP.

The question is whether P = NP: does the ability to verify a solution quickly imply you can also find one quickly? Most computer scientists believe P ≠ NP — that there are genuinely hard problems. If P = NP, modern cryptography (which depends on factoring large numbers being hard) would collapse, AI would become dramatically more powerful, and many optimization problems would become tractable overnight.`,
    keyPoints: [
      'P: problems solvable quickly (polynomial time)',
      'NP: problems whose solutions can be verified quickly',
      'P ⊆ NP — but does P = NP? That\'s the open question',
      'NP-complete problems are the hardest in NP (e.g., Traveling Salesman, SAT)',
      'Most researchers believe P ≠ NP, but no proof exists',
      'If P = NP: cryptography breaks, optimization explodes, AI transforms',
    ],
    evaluationGuide:
      'The explanation must capture: (1) distinction between solving a problem and checking a solution, (2) the question asks whether these are fundamentally different levels of difficulty, (3) why it matters practically. Good analogies: finding a key vs. checking if a key fits a lock. Red flags: claiming P = NP has been proven, confusing NP with "unsolvable", or saying NP means "non-polynomial".',
  },
  {
    id: 'chaos-theory',
    title: 'Chaos Theory',
    field: 'Mathematics',
    category: 'Dynamical Systems',
    difficulty: 3,
    icon: '🦋',
    shortDescription:
      'Deterministic systems can produce unpredictable behavior — tiny differences in starting conditions lead to wildly different outcomes over time.',
    conceptSummary: `Chaos theory studies how deterministic systems — ones governed by exact mathematical rules with no randomness — can nonetheless produce behavior that appears random and is practically impossible to predict long-term. The key concept is sensitive dependence on initial conditions, popularly known as the "butterfly effect": a butterfly flapping its wings in Brazil could, in principle, set off a chain of atmospheric events leading to a tornado in Texas.

Meteorologist Edward Lorenz stumbled upon chaos in 1961 while running weather simulations. He restarted a simulation from the middle using a printout rounded to three decimal places instead of the computer's six decimal places. Rather than getting nearly identical results, the simulation rapidly diverged into a completely different weather pattern. The tiny difference in starting conditions (0.000127) had cascaded into entirely different behavior.

Chaotic systems are not random — they follow strict rules and are fully deterministic. But they are exquisitely sensitive: even an uncertainty of 0.000000001 in the initial conditions will, after enough time, completely overwhelm any prediction. This is why weather forecasting beyond 10-14 days is fundamentally impossible, not merely a matter of better computers.

Chaotic attractors — the geometric objects that chaotic systems trace in phase space — often have fractal structure. The Lorenz attractor, shaped like a butterfly, traces endless orbits that never repeat but are always bounded. Chaos appears everywhere: in the double pendulum, cardiac rhythms, population dynamics, climate, and the long-term orbits of planets.`,
    keyPoints: [
      'Deterministic (rule-following) systems can produce unpredictable long-term behavior',
      'Sensitive dependence on initial conditions: tiny differences grow exponentially',
      'The butterfly effect: small causes can have large, unforeseen consequences',
      'Chaos is not randomness — it\'s extreme sensitivity to starting conditions',
      'Long-range weather forecasting is fundamentally limited, not just technologically',
      'Chaotic systems trace fractals in phase space (e.g., the Lorenz attractor)',
    ],
    evaluationGuide:
      'The explanation must capture: (1) small differences in starting conditions lead to dramatically different outcomes, (2) the system follows exact rules but is unpredictable in practice, (3) real-world example like weather. Good explanations reference the butterfly effect or Lorenz\'s weather simulation. Red flags: claiming chaotic systems are random, or saying chaos means "anything can happen for any reason".',
  },
  {
    id: 'neural-networks',
    title: 'Neural Networks & Deep Learning',
    field: 'Computer Science',
    category: 'Artificial Intelligence',
    difficulty: 3,
    icon: '🧠',
    shortDescription:
      'Layers of interconnected nodes that learn patterns from data by adjusting the strength of connections — loosely inspired by how neurons work in the brain.',
    conceptSummary: `A neural network is a computational system loosely inspired by the brain, designed to recognize patterns in data. It consists of layers of artificial "neurons" — mathematical functions that take inputs, multiply them by weights (strengths), sum them up, and pass the result through an activation function. The network learns by adjusting those weights through a process called backpropagation.

The typical structure has an input layer (receiving raw data like pixel values or word tokens), one or more hidden layers (extracting increasingly abstract features), and an output layer (producing the prediction). Early layers might detect edges in an image; middle layers, shapes; later layers, specific objects. This hierarchical feature extraction is why "deep" (many-layered) networks are so powerful.

Training works by showing the network labeled examples, comparing its output to the correct answer, and computing the error. The backpropagation algorithm calculates how much each weight contributed to the error and adjusts all weights slightly in the direction that reduces it — this is gradient descent. Repeat millions of times over millions of examples, and the network's weights encode the patterns in the data.

Modern deep learning, powered by GPUs and massive datasets, underpins virtually all of today's AI breakthroughs: image recognition, speech-to-text, language models like GPT, protein folding with AlphaFold, game-playing with AlphaGo, and drug discovery. The limitation is that networks learn statistical patterns without understanding causality, and require enormous amounts of data and compute.`,
    keyPoints: [
      'Layers of nodes with adjustable weights that transform inputs into outputs',
      'Learns by adjusting weights to reduce prediction error (gradient descent)',
      'Backpropagation algorithm efficiently calculates how to adjust each weight',
      'Deep networks extract hierarchical features (edges → shapes → objects)',
      'Requires large amounts of training data and computational power',
      'Powers image recognition, speech, language models, and protein folding',
    ],
    evaluationGuide:
      'The explanation must capture: (1) nodes with weighted connections learn from examples, (2) errors are used to adjust the weights (training), (3) layers extract increasingly complex features. Good analogies: a network of switches that adjusts based on how wrong it was. Red flags: saying neural networks "think like humans" or have true understanding, or confusing the network with biological neurons.',
  },
  {
    id: 'quantum-computing',
    title: 'Quantum Computing',
    field: 'Computer Science',
    category: 'Quantum Information',
    difficulty: 4,
    icon: '⚛️',
    shortDescription:
      'Computers that exploit quantum superposition and entanglement to perform certain calculations exponentially faster than classical computers.',
    conceptSummary: `Quantum computers use quantum bits (qubits) instead of classical bits. While a classical bit is always exactly 0 or 1, a qubit can be in a superposition — a combination of 0 and 1 simultaneously until measured. This is not just "storing two values at once" but a fundamentally different computational model.

The real power comes from two quantum phenomena. Superposition allows n qubits to represent 2^n states simultaneously — 50 qubits can represent over a quadrillion states at once. Entanglement creates correlations between qubits that have no classical equivalent, allowing quantum algorithms to exploit interference: amplifying paths leading to correct answers and canceling paths leading to wrong ones.

The result is that for specific problems, quantum algorithms can be exponentially faster than the best known classical algorithms. Shor's algorithm can factor large numbers exponentially faster than classical methods — threatening RSA encryption. Grover's algorithm searches an unsorted database in √N steps rather than N. Quantum simulation can model molecular chemistry that would take classical supercomputers longer than the universe's age.

Current quantum computers are noisy and error-prone ("NISQ" devices). Maintaining qubit coherence (preventing them from interacting with the environment and collapsing) is the central engineering challenge. Quantum error correction requires many physical qubits to protect one logical qubit. Fault-tolerant, large-scale quantum computers remain a future goal, but the potential implications for cryptography, drug discovery, and optimization are profound.`,
    keyPoints: [
      'Qubits can exist in superposition of 0 and 1, unlike classical bits',
      'n qubits represent 2^n states simultaneously',
      'Quantum algorithms use interference to amplify correct answers',
      'Shor\'s algorithm factors numbers exponentially faster — threatens RSA encryption',
      'Grover\'s algorithm searches in √N steps vs classical N steps',
      'Current hardware is noisy; decoherence is the main engineering challenge',
    ],
    evaluationGuide:
      'The explanation must capture: (1) qubits can be in multiple states simultaneously (superposition), (2) this enables certain calculations to explore many possibilities at once, (3) not universally faster — only for specific problem types. Red flags: claiming quantum computers solve all problems faster, confusing superposition with "trying all answers simultaneously and choosing the right one", or saying qubits are just "both 0 and 1 at the same time" without mentioning measurement.',
  },
  {
    id: 'rsa-cryptography',
    title: 'RSA Cryptography',
    field: 'Computer Science',
    category: 'Cryptography',
    difficulty: 3,
    icon: '🔐',
    shortDescription:
      'A public-key encryption system whose security depends on the fact that multiplying two large primes is easy, but factoring the product back is computationally hard.',
    conceptSummary: `RSA (Rivest-Shamir-Adleman) is the most widely used public-key cryptographic system. It solves a fundamental problem: how can two people communicate securely without meeting first to share a secret key? The answer is the public-key paradigm: everyone has two keys — a public key that anyone can use to encrypt messages, and a private key that only you hold to decrypt them.

The security of RSA rests on a mathematical asymmetry: multiplying two large prime numbers together is computationally trivial, but factoring the result back into its prime components is extremely hard for sufficiently large numbers. Given two primes p = 61 and q = 53, their product n = 3233 is immediate. But if I give you n = 3233 and ask you to find p and q, you'd need to search for factors. For 2048-bit numbers (the standard today), factoring is expected to take longer than the age of the universe on classical computers.

RSA key generation creates a public key (n, e) where n is the product of two large primes and e is a chosen exponent, and a private key d mathematically linked to e through the factoring relationship. Encrypting a message means raising it to the power e modulo n — a calculation anyone can do with the public key. Decrypting requires raising to the power d modulo n — which only works with the private key.

RSA secures HTTPS websites, email, SSH connections, and digital signatures. Its vulnerability to quantum computers (via Shor's algorithm) is driving the development of post-quantum cryptography standards.`,
    keyPoints: [
      'Public-key system: public key encrypts, private key decrypts',
      'Security relies on the difficulty of factoring large numbers',
      'Multiplying primes is easy; factoring the product is hard — an asymmetry',
      'Keys generated from the mathematical relationship between two large primes',
      'Secures HTTPS, email, SSH, and digital signatures',
      'Vulnerable to Shor\'s quantum algorithm — driving post-quantum cryptography research',
    ],
    evaluationGuide:
      'The explanation must capture: (1) the public/private key concept — anyone can encrypt, only you can decrypt, (2) security based on factoring difficulty, (3) the asymmetry between multiplication and factoring. Good analogies: a padlock (public key) that anyone can click shut but only you have the key to open. Red flags: confusing RSA with symmetric encryption or saying the public key is secret.',
  },
  {
    id: 'halting-problem',
    title: 'The Halting Problem',
    field: 'Computer Science',
    category: 'Computability Theory',
    difficulty: 4,
    icon: '🛑',
    shortDescription:
      'Alan Turing proved in 1936 that no algorithm can determine, for any arbitrary program and input, whether that program will eventually stop or run forever.',
    conceptSummary: `The Halting Problem, proved undecidable by Alan Turing in 1936, establishes a fundamental limit on what computers can compute. The question is: can we write a program H that takes any program P and its input I, and correctly answers "yes, P will eventually halt (stop)" or "no, P will run forever"? Turing proved that no such program H can exist.

The proof is an elegant diagonalization argument (a technique borrowed from Cantor's proof about infinity). Assume H exists. Now construct a new program D(P) that uses H to determine whether P halts when given itself as input. If H says P will halt, D loops forever. If H says P loops forever, D halts. Now run D on itself as input. If H says D(D) halts, then D(D) loops — contradiction. If H says D(D) loops, then D(D) halts — contradiction. Since H produces a contradiction in either case, H cannot exist.

The Halting Problem is not a quirk of a specific programming language or computer architecture — it applies to all computers that are "Turing complete" (can compute anything computable). This includes all modern general-purpose computers. No upgrade in speed or memory will solve it; it is a mathematical impossibility.

The result has profound implications: there is no general algorithm to verify that software is bug-free (it might loop), no perfect antivirus (you'd need to decide if code is malicious), and no omniscient program optimizer. Turing's proof preceded the first actual computers, establishing limits on computation before the machines existed.`,
    keyPoints: [
      'No program can determine for every program/input pair whether it halts or loops forever',
      'Proved undecidable by Turing in 1936 using a self-referential contradiction',
      'The proof constructs a program that contradicts any hypothetical halt-detector',
      'Applies to all Turing-complete systems — no hardware improvement can solve it',
      'Implies no general bug checker, perfect antivirus, or complete program verifier is possible',
      'Related to Gödel\'s incompleteness theorems — both are instances of self-reference limits',
    ],
    evaluationGuide:
      'The explanation must capture: (1) the basic question — can you always predict if a program stops?, (2) the answer is no — no program can determine this in general, (3) the proof uses a self-referential contradiction. Good explanations describe the contradiction: a program that does the opposite of what the halt-detector predicts. Red flags: saying specific programs can\'t be analyzed (only that the general case is impossible), or calling it a hardware limitation.',
  },
  {
    id: 'nash-equilibrium',
    title: 'Nash Equilibrium',
    field: 'Economics',
    category: 'Game Theory',
    difficulty: 3,
    icon: '🎲',
    shortDescription:
      "A stable outcome in strategic interactions where no player can improve their result by changing their strategy, given everyone else's choices.",
    conceptSummary: `A Nash Equilibrium, introduced by mathematician John Nash in 1950, is a state in a strategic interaction (a "game") where no participant can benefit by unilaterally changing their strategy, assuming all other participants keep theirs constant. It describes a kind of stable standoff — everyone is playing their best response to everyone else's actions.

The classic illustration is the Prisoner's Dilemma: two suspects are interrogated separately. If both stay silent, both get 1 year. If both confess, both get 3 years. If one confesses and the other doesn't, the confessor goes free and the silent one gets 5 years. The Nash Equilibrium is both confessing — not because it's the best collective outcome, but because each prisoner, reasoning about the other's likely action, finds confessing is always the safer choice. The equilibrium is stable even though mutual silence would be better for both.

Nash proved that every finite game with mixed strategies (probabilistic choices) has at least one equilibrium. This theorem earned him the 1994 Nobel Prize in Economics.

Nash Equilibria appear throughout economics, politics, biology, and computer science. The tragedy of the commons (overfishing, pollution), arms races, pricing strategies, and even evolutionary stable strategies in biology all follow Nash equilibrium logic. The concept also shows that rational individual behavior can lead to collectively suboptimal outcomes — a key insight for policy design.`,
    keyPoints: [
      'A state where no player can improve by changing their strategy unilaterally',
      'Each player\'s strategy is a "best response" to all other players\' strategies',
      'The Prisoner\'s Dilemma illustrates equilibrium that is bad for the collective',
      'Nash proved every finite game has at least one equilibrium (in mixed strategies)',
      'Rational individual choices can produce collectively suboptimal outcomes',
      'Applications: economics, arms races, auctions, evolutionary biology',
    ],
    evaluationGuide:
      'The explanation must capture: (1) a stable outcome where no player wants to change given what others are doing, (2) it doesn\'t mean everyone is happy — just that no one has incentive to deviate, (3) an example like Prisoner\'s Dilemma or traffic. Good analogies: "no one wants to be the only one to change" or a traffic gridlock where no one can improve by changing lanes. Red flags: saying Nash Equilibrium means the best outcome for everyone.',
  },
  {
    id: 'neuroplasticity',
    title: 'Neuroplasticity',
    field: 'Neuroscience',
    category: 'Brain Science',
    difficulty: 2,
    icon: '🧠',
    shortDescription:
      'The brain\'s ability to reorganize itself by forming and pruning neural connections throughout life in response to experience, learning, and injury.',
    conceptSummary: `Neuroplasticity refers to the brain's capacity to change its structure and function in response to experience, learning, behavior, environment, or injury. For most of the 20th century, scientists believed the adult brain was largely fixed — neurons were born, wired up, and that structure was permanent. We now know this is wrong. The brain remains remarkably plastic throughout life.

At the cellular level, plasticity happens through changes in synaptic strength (synaptic plasticity), formation of new connections (synaptogenesis), elimination of unused connections (pruning), and in some regions, growth of entirely new neurons (neurogenesis). The famous principle attributed to Donald Hebb is often summarized as: "Neurons that fire together, wire together." Repeated activation of the same neural pathway strengthens it; disused pathways weaken.

Learning a new skill — a musical instrument, a language, a sport — physically changes the brain. London taxi drivers who must memorize thousands of streets develop larger hippocampi (the brain region for spatial navigation). Blind individuals recruited their visual cortex for processing touch and reading Braille. Stroke patients can recover lost functions by routing neural pathways around damaged areas.

This has profound implications for rehabilitation, education, and mental health. The idea that people can literally grow new neural pathways through deliberate practice underpins growth mindset theory and evidence-based rehabilitation after brain injury. However, plasticity is not unlimited — certain developmental windows are critical, and some brain changes are harder to achieve in adulthood.`,
    keyPoints: [
      'The brain physically changes its structure in response to experience and learning',
      '"Neurons that fire together, wire together" — repeated use strengthens connections',
      'Unused connections are pruned; heavily used ones are reinforced',
      'Neurogenesis: new neurons can form in specific brain regions in adults',
      'Examples: taxi driver hippocampus growth, blind people using visual cortex for touch',
      'Underlies rehabilitation after stroke and supports growth mindset theory',
    ],
    evaluationGuide:
      'The explanation must capture: (1) the brain changes physically throughout life, not just in childhood, (2) learning and experience strengthen specific neural connections, (3) at least one real example. Good analogies: mental muscles that get stronger with use, paths in a forest that become wider with use. Red flags: saying neuroplasticity means the brain can change infinitely or regrow any lost function.',
  },
  {
    id: 'hard-problem-consciousness',
    title: 'The Hard Problem of Consciousness',
    field: 'Philosophy',
    category: 'Philosophy of Mind',
    difficulty: 5,
    icon: '👁️',
    shortDescription:
      "Why does physical brain activity give rise to subjective experience — to the 'what it's like' to see red, feel pain, or taste coffee?",
    conceptSummary: `Philosopher David Chalmers coined the term "hard problem of consciousness" in 1995 to describe the deep challenge of explaining why and how physical processes in the brain give rise to subjective experience — what philosophers call qualia or phenomenal consciousness.

There are "easy problems" of consciousness (still difficult scientifically, but in principle tractable): explaining how the brain integrates information, controls behavior, focuses attention, or reports on its own internal states. These can, at least in principle, be explained by identifying the right neural mechanisms. But even if we fully mapped every neuron, synapse, and electrical signal in the brain, the hard problem would remain: why does all that physical processing feel like anything at all? Why isn't there just information processing in the dark, with no subjective inner experience?

Consider seeing the color red. A physicist can describe the wavelength of light (620-750nm). A biologist can trace how photoreceptors activate, signals travel the optic nerve, and visual cortex neurons fire. But none of this explains why there is the specific subjective experience of redness — that particular quality you perceive. You could imagine a philosophical "zombie" — a being physically identical to you who processes information about red light but has no inner experience of it.

The hard problem divides thinkers into camps: physicalists (consciousness is entirely a physical phenomenon we simply don't understand yet), dualists (mind and matter are fundamentally different), panpsychists (consciousness is a fundamental property of the universe, like mass), and illusionists (the subjective "feel" is itself an illusion our brains construct). No consensus exists. It may be the deepest unsolved question in all of science and philosophy.`,
    keyPoints: [
      'Why does physical brain activity produce subjective experience (qualia)?',
      '"Easy problems": explaining brain functions and behaviors (in principle tractable)',
      '"Hard problem": why does processing feel like anything at all?',
      'The philosophical zombie thought experiment: could all brain functions occur without experience?',
      'No scientific or philosophical consensus; may require fundamental new concepts',
      'Positions: physicalism, dualism, panpsychism, illusionism',
    ],
    evaluationGuide:
      'The explanation must capture: (1) the distinction between explaining what the brain does vs. why it feels like something, (2) the core puzzle using a concrete example like color perception or pain, (3) why this is considered separate from and harder than explaining neural mechanisms. Good explanations reference the "what it\'s like" quality (qualia) even without using the word. Red flags: saying we just need better neuroscience to solve it, or confusing with other consciousness questions like awareness or attention.',
  },
  {
    id: 'gravitational-lensing',
    title: 'Gravitational Lensing',
    field: 'Physics',
    category: 'Astrophysics',
    difficulty: 3,
    icon: '🔭',
    shortDescription:
      "Massive objects bend the path of light passing near them — acting like natural telescopes that magnify and distort background galaxies and stars.",
    conceptSummary: `Gravitational lensing occurs when light from a distant object passes close to a massive body (like a galaxy or black hole) and its path is bent by the object's gravitational field. Just as glass lenses bend light through refraction, massive objects bend light through spacetime curvature — a consequence of Einstein's General Theory of Relativity.

Einstein's General Relativity tells us that mass curves the fabric of spacetime, and light travels along the straightest possible paths (geodesics) through that curved spacetime. Near massive objects, those geodesics are curved — so light that passes by a massive galaxy follows a curved trajectory, arriving at Earth from a slightly different direction than it would without the galaxy in the way.

The effect can be dramatic. A galaxy perfectly aligned between us and a more distant object creates an "Einstein ring" — the background object's light is spread into a ring around the foreground galaxy. More commonly, the alignment is imperfect, producing arcs or multiple images of the background object. Even without obvious arcs, measuring the tiny distortions of background galaxy shapes ("weak lensing") reveals the distribution of dark matter in galaxy clusters.

Gravitational lensing serves as both tool and test. It confirmed General Relativity when Eddington observed stars near the Sun during the 1919 solar eclipse. It magnifies distant galaxies we couldn't otherwise see. It reveals dark matter (which bends light but doesn't emit or absorb it). And it enabled the detection of exoplanets through microlensing.`,
    keyPoints: [
      'Mass curves spacetime; light follows curved paths near massive objects',
      'Acts like a natural lens, magnifying and distorting background sources',
      'Einstein ring: perfect alignment creates a ring of lensed light',
      'Weak lensing: statistical distortions of galaxy shapes map dark matter',
      'First confirmed in Eddington\'s 1919 solar eclipse observations',
      'Used to find exoplanets (microlensing), map dark matter, and see distant galaxies',
    ],
    evaluationGuide:
      'The explanation must capture: (1) gravity bends light, (2) this can create magnification or distortion effects, (3) at least one application or consequence. Good analogies: glass lenses or a ball on a rubber sheet bending paths. Red flags: saying light is physically attracted by gravity as if it has mass (Einstein\'s framing is spacetime curvature, not Newtonian attraction of massless photons).',
  },
  {
    id: 'molecular-orbital-theory',
    title: 'Molecular Orbital Theory',
    field: 'Chemistry',
    category: 'Quantum Chemistry',
    difficulty: 4,
    icon: '⚗️',
    shortDescription:
      'Electrons in molecules are not owned by individual atoms but spread across the whole molecule in probability clouds called molecular orbitals.',
    conceptSummary: `Molecular Orbital (MO) Theory describes the electronic structure of molecules by treating electrons as quantum mechanical waves that spread across the entire molecule, rather than being localized around individual atoms as in simpler models like Lewis structures.

In MO theory, when atoms bond to form a molecule, their atomic orbitals mathematically combine to form new molecular orbitals that belong to the whole molecule. Constructive combination (wavefunctions adding together) produces a bonding orbital with electron density concentrated between the nuclei — lower energy, stabilizing the bond. Destructive combination (wavefunctions canceling) produces an antibonding orbital with a node between the nuclei — higher energy, destabilizing.

Electrons fill molecular orbitals from lowest to highest energy (like filling atomic orbitals), following the Pauli exclusion principle. The bond order — a measure of bond strength — is half the difference between the number of electrons in bonding and antibonding orbitals. A bond order of 1 is a single bond; 2 is a double bond; 0 means no stable bond.

MO theory explains phenomena that simpler models can't: why O₂ is paramagnetic (attracted to magnetic fields) because two of its electrons occupy separate degenerate antibonding orbitals with parallel spins; why some molecules absorb visible light (UV/visible spectroscopy); why benzene's six electrons are delocalized around the entire ring, giving it unusual stability; and the mechanism of chemical reactions through frontier molecular orbital theory.`,
    keyPoints: [
      'Electrons in molecules occupy molecular orbitals that span the entire molecule',
      'Atomic orbitals combine to form bonding (stabilizing) and antibonding (destabilizing) MOs',
      'Bond order = (bonding electrons − antibonding electrons) / 2',
      'Explains O₂ paramagnetism, benzene delocalization, and molecular spectra',
      'Electrons fill MOs from lowest energy upward (Aufbau principle)',
      'Frontier MO theory predicts reactivity using HOMO and LUMO orbitals',
    ],
    evaluationGuide:
      'The explanation must capture: (1) electrons spread across the whole molecule, not just between two atoms, (2) bonding vs. antibonding orbitals and their effects, (3) at least one phenomenon this explains that simpler models can\'t. Good analogies: waves combining constructively (bigger wave, bonding) or destructively (canceling, antibonding). Red flags: confusing MO theory with Lewis dot structures or valence bond theory.',
  },
  {
    id: 'special-relativity',
    title: 'Special Relativity',
    field: 'Physics',
    category: 'Mechanics',
    difficulty: 4,
    icon: '⚡',
    shortDescription:
      `Einstein's 1905 theory showing that time and space are not absolute — they stretch and shrink depending on relative motion, and energy and mass are equivalent.`,
    conceptSummary: `Special Relativity, published by Albert Einstein in 1905, rests on two postulates: (1) the laws of physics are the same in all inertial (non-accelerating) reference frames, and (2) the speed of light in a vacuum is the same for all observers, regardless of their motion or the motion of the source. From these two simple statements, deeply counterintuitive consequences follow.

Time dilation: a clock moving relative to an observer ticks slower than one at rest. This is not a mechanical artifact — time itself passes more slowly for the moving object. Muons created in the upper atmosphere by cosmic rays should decay before reaching Earth given their half-life, but many survive because time passes more slowly in their reference frame as they travel near the speed of light. GPS satellites must account for this effect or navigation errors accumulate rapidly.

Length contraction: objects moving relative to an observer appear shorter in the direction of motion. At everyday speeds this effect is imperceptible, but near light speed the contraction becomes dramatic. Simultaneity is also relative: two events that appear simultaneous to one observer can appear to occur at different times to another observer in relative motion.

The most famous consequence is E = mc²: mass and energy are interchangeable, related by the square of the speed of light. A tiny amount of mass corresponds to an enormous amount of energy. Nuclear reactors work by converting a small fraction of nuclear mass into energy. Special Relativity applies to objects moving at constant velocity; General Relativity extends it to accelerating frames and gravity.`,
    keyPoints: [
      'Speed of light is constant for all observers — the foundation of the theory',
      'Time dilation: moving clocks run slower',
      'Length contraction: moving objects are shorter in the direction of motion',
      'Simultaneity is relative — two events simultaneous for one observer may not be for another',
      'E = mc²: mass and energy are equivalent and interconvertible',
      'GPS satellites must correct for relativistic time dilation',
    ],
    evaluationGuide:
      `The explanation must capture: (1) the speed of light is the same for all observers, leading to counterintuitive consequences, (2) time passes differently for objects in relative motion, (3) mass and energy are equivalent. Good explanations use the twin paradox or GPS example. Red flags: saying relativity means "everything is relative," or confusing Special with General Relativity.`,
  },
  {
    id: 'standard-model',
    title: 'The Standard Model of Particle Physics',
    field: 'Physics',
    category: 'Particle Physics',
    difficulty: 5,
    icon: '⚛️',
    shortDescription:
      'The theory that classifies all known elementary particles and three of the four fundamental forces, built from quarks, leptons, and gauge bosons.',
    conceptSummary: `The Standard Model is the most successful scientific theory ever tested, accurately predicting experimental results to extraordinary precision. It classifies all known elementary particles and describes how three of the four fundamental forces (electromagnetic, weak nuclear, strong nuclear) operate through the exchange of force-carrying particles called gauge bosons. Gravity is not yet incorporated.

Matter particles split into two families: quarks (which combine to form protons, neutrons, and other hadrons) and leptons (including electrons and neutrinos). There are six quarks (up, down, charm, strange, top, bottom) and six leptons, organized in three generations of increasing mass. Ordinary matter is made almost entirely of the lightest generation: up quarks, down quarks, and electrons.

Force-carrying particles (gauge bosons) transmit the fundamental forces: photons carry the electromagnetic force, W and Z bosons carry the weak nuclear force responsible for radioactive decay, and gluons carry the strong nuclear force that binds quarks inside protons and neutrons. The Higgs boson, discovered at CERN in 2012, is associated with the Higgs field that gives elementary particles their mass.

Despite its extraordinary success, the Standard Model is known to be incomplete. It does not include gravity, does not explain dark matter or dark energy, does not account for the matter-antimatter asymmetry in the universe, and does not explain why there are three generations of particles. Physicists believe it is a low-energy approximation of a deeper, more unified theory.`,
    keyPoints: [
      'Classifies all known elementary particles: quarks, leptons, gauge bosons, Higgs boson',
      'Matter is made of fermions (quarks and leptons) organized in three generations',
      'Forces are transmitted by gauge bosons: photons, W/Z bosons, gluons',
      'The Higgs field gives particles mass; Higgs boson confirmed in 2012',
      'Predicted antimatter, W/Z bosons, and Higgs boson before experimental discovery',
      'Incomplete: excludes gravity, dark matter, and matter-antimatter asymmetry',
    ],
    evaluationGuide:
      `The explanation must capture: (1) particles are organized into matter particles (quarks, leptons) and force carriers (bosons), (2) each force has a carrier particle, (3) the Higgs boson is connected to mass. Good explanations describe it as a "catalog" of nature's building blocks. Red flags: saying protons and neutrons are fundamental (they're made of quarks), or saying gravity is included in the Standard Model.`,
  },
  {
    id: 'superconductivity',
    title: 'Superconductivity',
    field: 'Physics',
    category: 'Condensed Matter',
    difficulty: 4,
    icon: '🧲',
    shortDescription:
      'Certain materials, cooled below a critical temperature, conduct electricity with absolutely zero resistance — and expel all magnetic fields from their interior.',
    conceptSummary: `Superconductivity is a quantum mechanical phenomenon where some materials, when cooled below a critical temperature, conduct electrical current with absolutely zero resistance. In a normal conductor, electrons scatter off vibrating atoms and impurities, converting electrical energy to heat. In a superconductor, this scattering disappears entirely. A current started in a superconducting ring could theoretically flow forever without any power source.

The microscopic mechanism in conventional superconductors (BCS theory, 1957) involves Cooper pairs. At low temperatures, electrons — which normally repel each other — can form weakly bound pairs through interactions with the crystal lattice. One electron slightly distorts the lattice, creating a region of positive charge that attracts a second electron. These pairs behave like bosons and condense into a single quantum state, flowing without scattering.

A defining property is the Meissner effect: when cooled into the superconducting state in the presence of a magnetic field, the material expels the magnetic field entirely from its interior. This is not simple diamagnetism — it is an active quantum process. The Meissner effect enables magnetic levitation: a magnet placed above a superconductor will float, as the superconductor pushes the field out.

Applications include MRI machines (superconducting magnets create the strong fields needed), particle accelerators (superconducting electromagnets steer particles in the LHC), and maglev trains. Conventional superconductors require cooling to near absolute zero. Recent experiments have achieved superconductivity closer to room temperature at very high pressures — a potential revolution in energy transmission.`,
    keyPoints: [
      'Zero electrical resistance below a critical temperature — current flows without energy loss',
      'Cooper pairs: electrons pair up via lattice interactions and condense into one quantum state',
      'Meissner effect: superconductors expel all magnetic fields from their interior',
      'The Meissner effect enables magnetic levitation above a superconductor',
      'Applications: MRI machines, particle accelerators (LHC), maglev trains',
      'Room-temperature superconductivity remains an active research frontier',
    ],
    evaluationGuide:
      'The explanation must capture: (1) zero resistance — electricity flows without loss, (2) this is a quantum effect requiring very low temperatures, (3) the Meissner effect and magnetic levitation as a striking demonstration. Good explanations use the levitating magnet or the idea of persistent currents. Red flags: confusing superconductivity with regular good conductors like copper.',
  },
  {
    id: 'natural-selection',
    title: 'Natural Selection & Evolution',
    field: 'Biology',
    category: 'Evolutionary Biology',
    difficulty: 2,
    icon: '🦎',
    shortDescription:
      'How inherited variation, combined with differential survival and reproduction, causes populations to gradually change over generations — the mechanism behind all biological diversity.',
    conceptSummary: `Natural selection, first described by Charles Darwin and Alfred Russel Wallace in 1858, is the primary mechanism of evolution. It operates through four conditions: (1) individuals in a population vary in their traits; (2) some variation is heritable; (3) individuals with certain traits survive and reproduce more successfully; (4) those traits become more common over successive generations.

Natural selection does not "try" to improve a species or act with any purpose. It is simply the statistical outcome of differential reproduction: traits that improve survival and reproduction become more common because the organisms carrying them leave more descendants. What counts as advantageous depends entirely on the current environment. A white fur coat helps a polar bear but would harm a mouse in a forest.

Evolution by natural selection is supported by an extraordinary range of evidence: the fossil record, comparative anatomy, direct observation of rapid evolution in bacteria and viruses (antibiotic resistance, flu mutations), DNA comparison across species, biogeography, and the direct breeding of domestic animals. It explains complex, adaptive features like the eye or immune system arising through incremental selection of small improvements over vast timescales.

Common misconceptions: evolution does not mean organisms "try" to adapt. It acts on existing variation, cannot anticipate future environments, and has no direction or goal. "Survival of the fittest" means reproductive fitness — leaving descendants — not physical strength. Evolution applies to populations over generations, not to individuals during their lifetime.`,
    keyPoints: [
      'Variation exists in populations; some variation is heritable',
      'Individuals better suited to their environment reproduce more',
      'Their traits become more common over generations — this is natural selection',
      'Selection has no goal or foresight — it acts only on existing variation',
      'Supported by fossils, genetics, observed evolution, anatomy, and biogeography',
      'Fitness means reproductive success, not physical strength or intelligence',
    ],
    evaluationGuide:
      `The explanation must capture: (1) heritable variation plus differential reproduction equals evolution, (2) selection has no purpose or direction, (3) it operates on populations over generations. Good explanations use antibiotic resistance, peppered moths, or the giraffe neck. Red flags: saying organisms "choose" to adapt, or confusing evolution with the origin of life.`,
  },
  {
    id: 'cell-signaling',
    title: 'Cell Signaling & Signal Transduction',
    field: 'Biology',
    category: 'Cell Biology',
    difficulty: 4,
    icon: '📡',
    shortDescription:
      'How cells receive messages from the outside world — hormones, growth factors, nerve impulses — and convert those chemical signals into specific cellular responses.',
    conceptSummary: `Cells constantly receive and send chemical messages that coordinate their behavior. Cell signaling describes how these messages are transmitted and interpreted. The core principle is signal transduction: converting an extracellular signal (a molecule binding to a receptor) into an intracellular response (a change in gene expression, cell movement, division, or death).

The process follows three stages. First, reception: a signaling molecule (ligand) binds to a specific receptor protein, usually on the cell's surface. The specificity is exquisite — like a lock and key — ensuring only the right signal triggers the right response. Different cell types express different receptors, which is why the same hormone (like adrenaline) causes different effects in different tissues.

Second, transduction: the binding event triggers a cascade of intracellular events, often involving protein phosphorylation (switching proteins on or off) and second messengers (small molecules like cyclic AMP that amplify and relay the signal). A single ligand binding to one receptor can activate dozens of proteins, each activating more — a signaling cascade that amplifies a tiny signal into a large response.

Third, response: the cascade ultimately changes cellular behavior — activating genes, altering enzyme activity, or triggering apoptosis (programmed cell death). Disruption of signaling pathways is central to many diseases. Cancer often involves mutations in signaling proteins (like RAS) that permanently switch cells into a "grow and divide" state. Many drugs work by blocking specific signaling molecules.`,
    keyPoints: [
      'Signaling molecules (ligands) bind to specific receptors — lock-and-key specificity',
      'Different cell types express different receptors, giving different responses to the same signal',
      'Signal transduction converts binding into intracellular changes via cascades',
      'Phosphorylation and second messengers amplify signals dramatically',
      'One receptor activation can trigger responses in many downstream proteins',
      'Cancer often involves mutations in signaling proteins that stay permanently active',
    ],
    evaluationGuide:
      'The explanation must capture: (1) a signaling molecule binds a specific receptor, (2) this triggers a chain of intracellular events that amplify the signal, (3) the final response is a change in cell behavior. Good analogies: a telephone chain, dominoes, or a lock-and-key that starts a factory assembly line. Red flags: confusing the signal (ligand) with the receptor, or describing signaling as direct DNA modification.',
  },
  {
    id: 'adaptive-immunity',
    title: 'The Adaptive Immune System',
    field: 'Biology',
    category: 'Immunology',
    difficulty: 3,
    icon: '🛡️',
    shortDescription:
      `How your body learns to recognize specific pathogens, builds custom weapons against them, and remembers them for life — the science behind vaccines and lasting immunity.`,
    conceptSummary: `The adaptive immune system is the body's precision defense force — capable of recognizing virtually any pathogen it encounters, mounting a targeted attack, and storing a memory for decades. Unlike the innate immune system (fast, general-purpose), the adaptive immune system is slow to activate but exquisitely specific and has immunological memory.

The two main cell types are B cells and T cells. B cells produce antibodies — Y-shaped proteins that bind to specific molecular targets called antigens on the surface of pathogens. Each B cell is programmed for one specific antigen shape, and the body maintains a vast library of different B cells. When a B cell's receptor matches a pathogen's antigen, it multiplies and secretes antibodies that tag the pathogen for destruction.

T cells come in two main types. Helper T cells (CD4+) coordinate the immune response — activating B cells and cytotoxic T cells. Cytotoxic T cells (CD8+) identify and destroy infected cells displaying bits of a pathogen on their surface. This is why fighting a viral infection requires not just antibodies but also a cellular hunt for already-infected cells.

After an infection resolves, long-lived memory B and T cells persist, carrying the blueprint for the original response. On re-exposure, they mount a much faster, stronger response — often eliminating the pathogen before any symptoms appear. Vaccines work by presenting harmless antigens to train memory cells without causing disease. The immune system cannot distinguish between a vaccine and a real infection.`,
    keyPoints: [
      'B cells produce antibodies that bind to specific antigens on pathogens',
      'Cytotoxic T cells destroy infected cells displaying pathogen antigens',
      'Helper T cells coordinate and amplify the entire immune response',
      'Memory B and T cells persist after infection, enabling rapid re-responses',
      'Vaccines present harmless antigens to train memory cells without causing disease',
      'Adaptive immunity is slow to activate but highly specific and long-lasting',
    ],
    evaluationGuide:
      `The explanation must capture: (1) each B or T cell targets one antigen — high specificity, (2) memory is the basis of lasting immunity and how vaccines work, (3) the difference between antibodies (B cells) and killer T cells. Good analogies: a wanted-poster system where cells learn to recognize specific pathogens. Red flags: confusing innate and adaptive immunity, or saying antibodies directly kill pathogens (they tag them for destruction).`,
  },
  {
    id: 'bayes-theorem',
    title: "Bayes' Theorem",
    field: 'Mathematics',
    category: 'Probability & Statistics',
    difficulty: 2,
    icon: '📊',
    shortDescription:
      `A mathematical rule for updating your beliefs when new evidence arrives — prior probability combined with the likelihood of the evidence gives you a correct, updated probability.`,
    conceptSummary: `Bayes' Theorem, formulated by Reverend Thomas Bayes in the 18th century, describes how to rationally update the probability of a hypothesis when new evidence arrives. The formula is P(H|E) = P(E|H) × P(H) / P(E), but the intuition is more important: your updated belief in a hypothesis equals your prior belief × how much the evidence favors that hypothesis over alternatives.

The classic medical example illustrates why it matters. Suppose a disease affects 1% of the population. A test is 99% accurate (correctly detects disease 99% of the time, and correctly clears healthy people 99% of the time). You test positive. What is the probability you have the disease? Most people guess 99%. The correct answer is about 50%. Of 10,000 people tested, 100 have the disease and the test catches 99 of them. But 9,900 are healthy, and 1% of those (99 people) also test positive falsely. So of the 198 positive results, only 99 actually have the disease.

This counterintuitive result — the base rate fallacy — shows that even highly accurate tests generate many false positives when the condition is rare. Ignoring the base rate (prior probability) and focusing only on test accuracy is a systematic error that Bayes' Theorem corrects. Medical overdiagnosis, wrongful convictions based on forensic evidence, and spam filter design all involve applying or failing to apply Bayesian reasoning.

Bayesian reasoning is foundational in statistics, machine learning, medical diagnosis, and scientific inference. It provides a framework for distinguishing between strong evidence that should substantially shift beliefs and weak evidence that should move beliefs only slightly. Bayesian inference is also used to model how rational agents should form and update beliefs over time.`,
    keyPoints: [
      'Updated probability = prior probability × likelihood ratio',
      'Base rate (prior probability) must be factored in — ignoring it causes systematic errors',
      'Rare conditions generate mostly false positives even with highly accurate tests',
      'P(H|E) = P(E|H) × P(H) / P(E)',
      'Applied in medical testing, spam filters, machine learning, and courtroom reasoning',
      'Bayesian updating: the rational way to revise beliefs when new evidence arrives',
    ],
    evaluationGuide:
      `The explanation must capture: (1) prior probability must be combined with evidence to get the correct updated probability, (2) the base rate fallacy — rare conditions produce mostly false positives even with accurate tests, (3) a concrete example. Good explanations use the medical testing scenario. Red flags: stating Bayes' Theorem is just a formula without explaining intuition, or claiming accurate tests always give reliable results.`,
  },
  {
    id: 'topology',
    title: 'Topology',
    field: 'Mathematics',
    category: 'Geometry',
    difficulty: 4,
    icon: '🍩',
    shortDescription:
      'The study of properties that survive stretching, bending, and twisting — but not tearing or gluing. A coffee mug and a donut are topologically identical.',
    conceptSummary: `Topology is the branch of mathematics that studies properties of space preserved under continuous deformations — stretching, bending, compressing, or twisting — but not tearing or gluing. Two objects are topologically equivalent (homeomorphic) if one can be continuously deformed into the other. The famous example: a coffee mug and a donut (torus) are topologically the same — both have exactly one hole. A sphere has none.

The topological properties that matter are not distances, angles, or exact shapes, but more fundamental features: the number of holes, whether a surface has two sides or one (orientability), and the overall connectivity structure. Topology asks what is most fundamental about a space's structure. Two geographically different subway maps could be topologically identical if they have the same pattern of connections.

A key concept is the Euler characteristic (V - E + F), which counts vertices, edges, and faces and gives a topological invariant. For any convex polyhedron this equals 2, for a torus it equals 0. The Mobius strip is a famous topological oddity — a surface with only one side and one edge, created by giving a strip of paper a half twist and connecting the ends. An ant walking its center returns to its starting point having traversed both "sides."

Topology has profound applications in modern physics — general relativity involves topological concepts about spacetime, and the 2016 Nobel Prize in Physics was awarded for topological phases of matter. In data science, topological data analysis extracts the shape of high-dimensional datasets. The question of whether the universe is a sphere, torus, or something else is an active cosmological research area.`,
    keyPoints: [
      'Topology studies properties preserved under stretching and bending but not tearing',
      'Two shapes are equivalent if one can be continuously deformed into the other',
      'A coffee mug and a donut (torus) are topologically identical — both have one hole',
      'The Euler characteristic (V - E + F) is a topological invariant',
      'The Mobius strip has only one side and one edge',
      'Applications: physics (spacetime topology), data analysis, quantum materials',
    ],
    evaluationGuide:
      'The explanation must capture: (1) topology ignores distances and angles — only connectivity and holes matter, (2) two objects are equivalent if one can be deformed into the other without tearing, (3) at least one concrete example. Good explanations use the rubber sheet analogy or classify shapes by number of holes. Red flags: confusing topology with geometry (topology does not care about distances or angles).',
  },
  {
    id: 'information-theory',
    title: 'Information Theory & Shannon Entropy',
    field: 'Mathematics',
    category: 'Information Theory',
    difficulty: 4,
    icon: '📡',
    shortDescription:
      `Claude Shannon's mathematical theory of communication: how to measure information, quantify uncertainty, and find the fundamental limits of data compression and transmission.`,
    conceptSummary: `Information Theory was founded by Claude Shannon in his landmark 1948 paper. It provides a rigorous framework for quantifying information, measuring uncertainty, and establishing the fundamental limits of data storage and transmission. Shannon answered a deceptively simple question: how do you measure information?

Shannon's key insight was that information is surprise. If I tell you something you were certain of, I have given you no information. If I tell you something completely unexpected, I have given you a lot. He formalized this with Shannon entropy H = −Σ p(x) log₂ p(x), which measures average uncertainty. A fair coin flip has entropy of 1 bit — exactly one bit of information is resolved by the result. A coin that always lands heads has entropy 0 — no uncertainty, no information.

Shannon proved two fundamental theorems. The source coding theorem establishes the theoretical minimum bits needed to encode a message: no compression scheme can beat the source's entropy. ZIP files, MP3s, and JPEGs approach but cannot beat this limit. The channel capacity theorem gives the maximum rate at which information can be reliably transmitted over a noisy channel. Trying to communicate faster than this rate guarantees errors; at or below this rate, perfect communication is theoretically possible.

Information theory has penetrated every corner of modern technology: data compression, error-correcting codes (enabling scratched CDs and deep-space transmissions to still work), cryptography, machine learning (mutual information measures how much two variables share), and biology (DNA can be analyzed as an information channel). Shannon's 1948 paper is considered one of the most influential scientific works of the 20th century.`,
    keyPoints: [
      'Information is surprise: unlikely events carry more information than likely ones',
      'Shannon entropy measures average uncertainty in a probability distribution, in bits',
      'Source coding theorem: no compression can beat the source entropy — an absolute limit',
      'Channel capacity: maximum reliable communication rate over a noisy channel',
      'Entropy of 0 means no uncertainty; maximum entropy means complete uncertainty',
      'Applications: data compression (ZIP, MP3), error correction, cryptography, machine learning',
    ],
    evaluationGuide:
      `The explanation must capture: (1) information is quantified as surprise — unlikely events carry more information, (2) entropy measures average information content, (3) there are fundamental limits on compression and transmission. Good analogies: guessing a fair coin vs. a loaded coin, or the number of yes/no questions needed to identify something. Red flags: confusing Shannon entropy with thermodynamic entropy, or saying information theory is just about data compression.`,
  },
  {
    id: 'blockchain',
    title: 'Blockchain & Distributed Consensus',
    field: 'Computer Science',
    category: 'Distributed Systems',
    difficulty: 3,
    icon: '🔗',
    shortDescription:
      'A distributed ledger where transactions are grouped into tamper-proof blocks and chained together cryptographically — so no single party controls or can alter the record.',
    conceptSummary: `A blockchain is a distributed ledger — a record of transactions shared and maintained across many computers simultaneously, with no central authority. Its key innovation is tamper-resistance through cryptographic chaining: each block of transactions contains a hash (a cryptographic fingerprint) of the previous block, linking them in a chain. Altering any block would change its hash, breaking the chain and requiring all subsequent blocks to be recalculated.

Transactions are broadcast to a peer-to-peer network and collected into blocks. Before being added, they are validated through a consensus mechanism — rules that determine which version of the ledger is correct. In Bitcoin's proof-of-work (PoW) system, computers ("miners") compete to solve a computationally hard puzzle. The winner earns the right to add the next block and receives newly created cryptocurrency as a reward. The puzzle's difficulty ensures that rewriting history requires more computational power than the entire honest network, making attacks economically impractical.

Other consensus mechanisms include proof-of-stake (PoS), used by Ethereum, where validators stake cryptocurrency as collateral rather than burning electricity. The blockchain's design creates Byzantine fault tolerance — the system continues working correctly even when some participants are malicious or unreliable, without requiring trust in any single party.

The result is a system where participants who do not trust each other can agree on a shared truth. Beyond cryptocurrency, blockchain has been applied to smart contracts (self-executing code that automatically enforces agreements), supply chain tracking (immutably recording the origin of goods), and digital ownership. Limitations include high energy consumption (PoW), scalability challenges, and the oracle problem (blockchains cannot independently verify real-world facts fed to them).`,
    keyPoints: [
      'Distributed ledger: shared record across many computers with no central authority',
      'Cryptographic hashing chains blocks together — altering any block breaks the chain',
      "Consensus mechanisms (proof-of-work, proof-of-stake) let distrusting parties agree",
      'Proof-of-work: solving hard computational puzzles validates transactions',
      'Smart contracts: self-executing code stored and enforced on the blockchain',
      'Limitations: energy use, scalability (~7 tx/sec for Bitcoin), oracle problem',
    ],
    evaluationGuide:
      `The explanation must capture: (1) a shared ledger where all records are public and linked cryptographically, (2) no central authority — consensus through the network determines truth, (3) what makes it tamper-resistant. Good analogies: a shared ledger where all edits are permanent and visible to everyone. Red flags: saying blockchain is unhackable (51% attacks exist), confusing blockchain with Bitcoin specifically, or claiming blockchain solves all trust problems.`,
  },
  {
    id: 'transformer-attention',
    title: 'The Transformer & Self-Attention',
    field: 'Computer Science',
    category: 'Artificial Intelligence',
    difficulty: 4,
    icon: '🤖',
    shortDescription:
      'The architecture behind GPT, BERT, and most modern AI — it learns which parts of an input to attend to when processing each element, enabling parallelism and long-range language understanding.',
    conceptSummary: `The Transformer architecture, introduced in the 2017 paper "Attention Is All You Need," revolutionized natural language processing and has since spread to vision, biology (AlphaFold), and audio. Its core innovation is the self-attention mechanism, which replaced recurrent neural networks (RNNs) that processed sequences one word at a time.

Self-attention allows each element in a sequence to directly "look at" every other element and decide how much to weight them when computing its own representation. Each input is projected into three vectors: a query (what am I looking for?), a key (what do I contain?), and a value (what information do I share?). Attention scores are computed as the dot product of queries and keys, scaled and normalized to produce weights, then used to form a weighted sum of values. The result: each word's representation is influenced by every other word, weighted by relevance.

Multi-head attention runs several attention computations in parallel, each learning different types of relationships — one head might capture syntactic dependencies, another semantic similarity, another coreference. A full Transformer stacks many layers of multi-head attention with feed-forward networks, layer normalization, and residual connections. Crucially, the entire sequence is processed simultaneously (unlike RNNs), making training massively parallelizable on GPUs.

This enabled training on far larger datasets than before. GPT models are Transformer decoders trained to predict the next token; BERT is a Transformer encoder trained with masked token prediction. Vision Transformers apply the same mechanism to image patches. AlphaFold uses attention to reason about spatial relationships between amino acids. The Transformer's success demonstrates that a sufficiently expressive attention mechanism, combined with scale, can learn an extraordinary range of tasks.`,
    keyPoints: [
      'Self-attention: each element weighs all others to compute its own representation',
      'Query, key, value vectors implement the attention mechanism',
      'Multi-head attention runs several attention computations in parallel',
      'Processes entire sequences simultaneously — enables GPU parallelism unlike RNNs',
      'Stacked attention layers with feed-forward networks form the full Transformer',
      'Foundation of GPT, BERT, AlphaFold, Vision Transformers, and most modern AI',
    ],
    evaluationGuide:
      `The explanation must capture: (1) attention allows each element to look at all others and decide what is relevant, (2) this enables long-range dependencies in language, (3) why this improved on previous sequence models (parallelism, long-range). Good analogies: a word checking its context — the word "bank" checks whether "river" or "money" appears nearby. Red flags: confusing the Transformer with a general neural network, or claiming GPT understands language in a human sense.`,
  },
  {
    id: 'chemical-equilibrium',
    title: "Chemical Equilibrium & Le Chatelier's Principle",
    field: 'Chemistry',
    category: 'Physical Chemistry',
    difficulty: 3,
    icon: '⚖️',
    shortDescription:
      'How reversible chemical reactions reach a balance between forward and reverse processes — and how changing conditions shifts that balance in predictable ways.',
    conceptSummary: `Many chemical reactions are reversible: reactants form products, but those products can also react to reform the reactants. Chemical equilibrium is the dynamic state where the forward and reverse reactions occur at equal rates, so concentrations remain constant over time. Crucially, equilibrium is not static — molecules are constantly reacting in both directions; it's the rates that are equal, not that reactions have stopped.

The position of equilibrium is characterized by the equilibrium constant K. A large K (K >> 1) means the reaction strongly favors products; a small K (K << 1) means it mostly stays as reactants. K depends on temperature but not on the amounts of reactants, the presence of a catalyst, or pressure (for non-gas reactions). A catalyst speeds up reaching equilibrium without changing its position.

Le Chatelier's Principle states: if a system at equilibrium is disturbed, it will shift to partially counteract that disturbance. Adding more reactant shifts equilibrium toward products to consume the excess. Removing a product shifts toward products to replace the deficit. Increasing pressure in a gas-phase reaction shifts toward the side with fewer moles of gas. Increasing temperature shifts toward the endothermic (heat-absorbing) direction.

Le Chatelier's Principle is widely applied in industrial chemistry. The Haber-Bosch process for making ammonia (N₂ + 3H₂ = 2NH₃) uses high pressure (shifts toward fewer gas moles, i.e., products) but only moderate temperature — higher temperature shifts the exothermic reaction backward, reducing yield. Understanding equilibrium is also central to acid-base chemistry, biological enzyme function, and hemoglobin's oxygen binding.`,
    keyPoints: [
      'Equilibrium: forward and reverse reactions occur at equal rates — concentrations remain constant',
      'The equilibrium constant K characterizes how far a reaction proceeds',
      'K depends on temperature, not on amounts added or presence of a catalyst',
      "Le Chatelier's Principle: disturbances cause the system to shift to compensate",
      'Adding reactant, removing product, or increasing pressure shifts toward products',
      "Industrial example: Haber-Bosch process optimizes conditions using Le Chatelier's Principle",
    ],
    evaluationGuide:
      `The explanation must capture: (1) equilibrium is dynamic — reactions still occur in both directions, (2) Le Chatelier's Principle: disturbances cause the system to shift to compensate, (3) at least one application. Good analogies: a seesaw that adjusts when you change the weight on one side. Red flags: saying equilibrium means the reaction has stopped, claiming a catalyst changes the equilibrium position, or confusing equilibrium constant with reaction rate.`,
  },
  {
    id: 'entropy-second-law',
    title: 'Entropy & the Second Law of Thermodynamics',
    field: 'Chemistry',
    category: 'Thermodynamics',
    difficulty: 3,
    icon: '🌡️',
    shortDescription:
      'Energy spontaneously spreads and disperses. The total disorder (entropy) of the universe always increases — and this directionality is why time has an arrow.',
    conceptSummary: `The Second Law of Thermodynamics states that in any spontaneous process, the total entropy of the universe increases. Entropy is often described as "disorder," but more precisely it is the number of microscopic arrangements (microstates) that correspond to a given observable macrostate. A messy room has more possible arrangements of the same objects than a tidy one — so it has higher entropy. The universe is fundamentally more likely to be in high-entropy states because there are vastly more of them.

Molecules in a gas do not spontaneously concentrate in one corner — the probability is astronomically small. If you open a bottle of perfume in a room, the molecules diffuse because there are vastly more microstates with them spread out than bunched together. Heat flows from hot to cold for the same statistical reason: the number of ways thermal energy can be distributed increases enormously when it spreads.

This gives time its direction — the "arrow of time." The laws of physics at the microscopic level are nearly time-symmetric. But at the macroscopic level, the second law imposes a statistical direction: entropy increases forward in time, giving us the irreversibility we experience. You cannot unscramble an egg or unfurl smoke from a chimney. This thermodynamic arrow of time connects to the cosmological fact that the universe began in an extraordinarily low-entropy state at the Big Bang.

Entropy is not just destruction — it is the engine of life. Cells are local decreases in entropy (order is built), but they export entropy (heat, waste) to the environment in far larger amounts, satisfying the second law. Free energy (Gibbs or Helmholtz) combines entropy and enthalpy to predict whether chemical reactions in living cells will occur spontaneously.`,
    keyPoints: [
      'Entropy measures the number of microscopic arrangements available to a system',
      'Second Law: total entropy of the universe always increases in spontaneous processes',
      'High-entropy states are statistically overwhelming compared to low-entropy ones',
      'Heat flows from hot to cold; gases expand — all because more microstates exist',
      'The second law gives time its direction — entropy increases going forward',
      'Cells decrease local entropy but export far more entropy to the surrounding environment',
    ],
    evaluationGuide:
      `The explanation must capture: (1) entropy measures disorder or number of possible arrangements, (2) spontaneous processes increase total entropy because high-entropy states are statistically overwhelming, (3) at least one everyday example. Good analogies: shuffling cards — far more combinations are disordered than ordered. Red flags: saying the second law means everything becomes less ordered everywhere (local decreases are fine if entropy elsewhere increases more), or confusing entropy with energy.`,
  },
  {
    id: 'dopamine-reward',
    title: 'The Dopamine Reward System',
    field: 'Neuroscience',
    category: 'Neurochemistry',
    difficulty: 2,
    icon: '⚡',
    shortDescription:
      `Dopamine does not signal pleasure — it signals prediction error. It fires when rewards are better than expected and drops when they are worse, driving learning and motivation.`,
    conceptSummary: `Dopamine is a neurotransmitter produced mainly in midbrain regions (the ventral tegmental area and substantia nigra) that project to the striatum, prefrontal cortex, and other areas. Popularized as the "pleasure chemical," dopamine's actual role is more nuanced: it signals the discrepancy between expected and actual rewards — what neuroscientists call reward prediction error.

When an unexpected reward occurs, dopamine neurons fire strongly — "this was better than expected, update your model." When a predicted reward arrives on schedule, dopamine neurons show little response — the prediction was accurate, nothing to update. When an expected reward fails to materialize, dopamine neurons are suppressed below baseline — "this was worse than expected, revise your prediction." This is precisely the teaching signal used in temporal difference learning, a powerful reinforcement learning algorithm.

This explains why slot machines are so addictive: the unpredictable schedule of rewards maximizes dopamine prediction errors. Each win is genuinely unexpected; the unpredictability keeps the dopamine system constantly engaged. Addiction hijacks this system: drugs like cocaine and amphetamines flood the synapse with dopamine artificially, creating a massive "better than expected" signal far beyond what natural rewards can produce. Over time, the brain reduces dopamine receptors — tolerance builds, and the drug is needed just to feel normal.

Dopamine also plays a role in motivation, movement, and attention. Parkinson's disease involves degeneration of dopamine neurons in the substantia nigra, causing movement difficulties; L-DOPA treatment partially replaces dopamine. Dopamine in the prefrontal cortex is critical for working memory and cognitive control. The complete picture of dopamine is multi-faceted: motivation, reinforcement learning, movement, and attention.`,
    keyPoints: [
      'Dopamine signals reward prediction error, not pleasure itself',
      'Dopamine fires for unexpected rewards, stays flat for expected ones, dips for missed rewards',
      'This prediction error signal drives reinforcement learning in the brain',
      'Unpredictable rewards (slot machines) maximize dopamine engagement — basis of addiction',
      'Addictive drugs flood the system, eventually suppressing natural reward responses',
      "Parkinson's disease involves loss of dopamine neurons; L-DOPA partially restores function",
    ],
    evaluationGuide:
      `The explanation must capture: (1) dopamine signals the difference between expected and actual reward, not pleasure directly, (2) this drives learning — update your world model when reality deviates from prediction, (3) why unpredictable rewards and drugs hijack the system. Good analogies: a prediction error signal that only comments when you do better or worse than average. Red flags: saying dopamine is the "happiness chemical," or claiming dopamine explains all emotions.`,
  },
  {
    id: 'working-memory',
    title: 'Working Memory & Cognitive Load',
    field: 'Neuroscience',
    category: 'Cognitive Neuroscience',
    difficulty: 2,
    icon: '🗂️',
    shortDescription:
      'Your mental scratch pad — the limited-capacity system that holds and manipulates information in the moment, and why overloading it makes learning significantly harder.',
    conceptSummary: `Working memory is the cognitive system that temporarily holds and manipulates information during ongoing mental tasks — the mental scratch pad you use to follow a conversation, do mental arithmetic, or understand a sentence while reading. Unlike long-term memory (vast and relatively permanent), working memory is severely limited. George Miller's classic 1956 paper established the "magical number seven, plus or minus two" — people can hold roughly 5 to 9 items at once. More recent research suggests the capacity is closer to 4 meaningful chunks.

Alan Baddeley's influential model divides working memory into components: a central executive (attentional controller), a phonological loop (holds speech-based information — the inner voice), a visuospatial sketchpad (holds visual and spatial information), and an episodic buffer (connects working memory to long-term memory). Tasks that use the same component compete for resources — you cannot simultaneously maintain a phone number and follow verbal directions as easily as if they used separate channels.

Cognitive load theory, developed by John Sweller, applies these insights to learning. It distinguishes intrinsic load (the inherent complexity of material), extraneous load (unnecessary mental effort from poor instruction design — split attention, confusing layout), and germane load (effort that builds schemas in long-term memory). Good instruction design reduces extraneous load so learners can invest cognitive resources in genuine understanding.

Working memory capacity is highly predictive of academic achievement and fluid intelligence. It declines with age and is disrupted by stress and sleep deprivation. The solution to its limitations is chunking: grouping information into meaningful units reduces the number of items to hold. An expert chess player does not remember 32 individual piece positions — they see 6-8 meaningful patterns. Expertise is, in part, the building of rich long-term memory structures that offload working memory.`,
    keyPoints: [
      'Working memory temporarily holds and manipulates information — capacity is around 4 chunks',
      "Baddeley's model: central executive, phonological loop, visuospatial sketchpad, episodic buffer",
      'Cognitive load theory: intrinsic, extraneous, and germane load',
      'Extraneous load (poor design) wastes limited working memory capacity',
      'Chunking reduces item count by grouping information into meaningful units',
      'Working memory capacity predicts academic performance and fluid intelligence',
    ],
    evaluationGuide:
      'The explanation must capture: (1) working memory is limited in capacity and differs from long-term memory, (2) overloading it impairs learning and performance, (3) strategies like chunking help manage the limit. Good analogies: RAM vs. hard drive storage, or a whiteboard that can only hold a few items at once. Red flags: confusing working memory with short-term memory, or claiming working memory can be dramatically expanded through training.',
  },
  {
    id: 'supply-demand',
    title: 'Supply, Demand & Market Equilibrium',
    field: 'Economics',
    category: 'Microeconomics',
    difficulty: 2,
    icon: '📈',
    shortDescription:
      'The foundational model of how prices emerge from the interaction of buyers and sellers — and why prices rise, fall, and adjust whenever conditions change.',
    conceptSummary: `The supply and demand model is the cornerstone of microeconomics. It explains how prices emerge from the decentralized interaction of many buyers and sellers in a market, each pursuing their own interests, without any central coordinator. The model has two sides: demand (how much consumers want to buy at each price) and supply (how much producers want to sell at each price).

The law of demand: at higher prices, consumers buy less; at lower prices, they buy more. This inverse relationship reflects diminishing marginal utility — additional units provide decreasing satisfaction. The law of supply: at higher prices, producers supply more; at lower prices, they supply less. Higher prices make production more profitable and attract new producers.

The equilibrium price is where quantity demanded equals quantity supplied — the market-clearing price. At prices above equilibrium, there is a surplus (producers want to sell more than consumers want to buy), and competition among sellers pushes prices down. At prices below equilibrium, there is a shortage, and competition among buyers pushes prices up. Markets naturally gravitate toward equilibrium.

Shifts in the curves — not movements along them — change equilibrium. Demand shifts when incomes, tastes, or substitute prices change. Supply shifts when production costs change or technology improves. Elasticity measures how sensitively quantity responds to price changes — inelastic goods (insulin, gasoline) show little response; elastic goods (luxury vacations, soft drinks) show large responses. Price controls (rent ceilings, minimum wages) prevent markets from clearing, creating permanent shortages or surpluses.`,
    keyPoints: [
      'Demand curve: higher prices reduce quantity demanded (inverse relationship)',
      'Supply curve: higher prices increase quantity supplied (direct relationship)',
      'Equilibrium: where supply and demand intersect — the market-clearing price',
      'Surpluses push prices down; shortages push prices up — markets self-correct',
      'Shifts in curves (tastes, costs, income) move equilibrium price and quantity',
      'Elasticity: how much quantity responds to a given price change',
    ],
    evaluationGuide:
      `The explanation must capture: (1) consumers buy less at higher prices; producers supply more at higher prices, (2) equilibrium is where these balance — the natural price, (3) disturbances shift equilibrium or price controls prevent markets from clearing. Good analogies: an auction, or umbrella prices on rainy days. Red flags: confusing a movement along a curve (price change) with a shift of the curve (change in underlying conditions).`,
  },
  {
    id: 'keynesian-economics',
    title: 'Keynesian Economics & Aggregate Demand',
    field: 'Economics',
    category: 'Macroeconomics',
    difficulty: 3,
    icon: '💰',
    shortDescription:
      `John Maynard Keynes' insight that economies can get stuck in recessions — and why government spending and monetary policy can pull them out when private demand collapses.`,
    conceptSummary: `Keynesian economics, developed by John Maynard Keynes during the Great Depression, challenged the classical view that economies automatically self-correct to full employment. Keynes argued that in the short run, aggregate demand (total spending: consumption + investment + government + net exports) determines output and employment. When private demand collapses, the economy can get stuck in a low-output, high-unemployment equilibrium that does not automatically correct.

The central mechanism is the paradox of thrift: in a recession, each individual rationally tries to save more, but if everyone saves simultaneously, total spending falls, businesses cut production, workers are laid off, incomes fall, and the economy shrinks further. What is rational for each individual is catastrophic for the collective — a fallacy of composition that Keynes placed at the center of macroeconomic analysis.

Keynes's prescription: during downturns, governments should increase spending (fiscal stimulus) to compensate for collapsed private demand. This works through the multiplier effect: government spending increases incomes, which are partly spent, increasing more incomes, which are partly spent again. A $1 billion government program might ultimately increase GDP by $1.5 billion or more. Alternatively, monetary policy — lowering interest rates — can encourage investment and borrowing.

Modern Keynesian economics has evolved considerably. The debate is not whether governments should ever intervene, but when, how much, and whether fiscal or monetary policy is more effective. The 2008 financial crisis and COVID-19 recession both triggered large Keynesian fiscal responses. Critics (monetarists and real business cycle theorists) argue that fiscal stimulus creates debt and crowds out private investment.`,
    keyPoints: [
      'Aggregate demand (C + I + G + NX) determines short-run output and employment',
      "Economies can get stuck in low-demand equilibria — markets don't always self-correct quickly",
      'Paradox of thrift: individual saving is rational but collective saving hurts in recessions',
      'Fiscal stimulus: government spending compensates for collapsed private demand',
      'Multiplier effect: initial spending generates successive rounds of further spending',
      'Monetary policy (interest rate cuts) also stimulates demand; debate continues on effectiveness',
    ],
    evaluationGuide:
      `The explanation must capture: (1) aggregate demand drives the economy in the short run, (2) demand can collapse and the economy gets stuck — markets do not always self-correct, (3) government spending can act as a demand substitute through the multiplier. Good analogies: a circular flow of money — if spending slows, everyone's income falls. Red flags: confusing Keynesian with socialist economics, or claiming Keynes argued for permanent deficit spending (he argued for counter-cyclical policy).`,
  },
  {
    id: 'ship-of-theseus',
    title: 'The Ship of Theseus',
    field: 'Philosophy',
    category: 'Metaphysics',
    difficulty: 2,
    icon: '⛵',
    shortDescription:
      `If you replace every plank of a ship one by one, is it still the same ship? A thought experiment exploring identity, continuity, and what makes something the same thing over time.`,
    conceptSummary: `The Ship of Theseus is one of philosophy's oldest paradoxes, attributed to Plutarch. According to Athenian myth, Theseus's ship was preserved by the Athenians as a memorial. Over time, as planks rotted, they were replaced one by one. Eventually, every single plank had been replaced. The question: is it still the same ship? Now imagine someone collected all the old planks and reassembled them. Which one would be the "real" Ship of Theseus?

This puzzle cuts to the heart of identity over time — what philosophers call diachronic identity. We intuitively believe objects persist through change: a tree is "the same tree" after losing leaves, a person is "the same person" after every cell in their body is replaced. But what makes something persist as the same thing? The puzzle forces us to choose between criteria: spatial-temporal continuity (the ship that stayed in Athens), material composition (the ship rebuilt from original planks), functional identity (whichever best serves the memorial role), or something else.

The paradox extends naturally to personal identity — what makes you the same person you were as a child? Almost all your cells have been replaced. Your beliefs, memories, and personality have changed. John Locke argued for psychological continuity: personal identity consists in connected memories and consciousness, not physical substance. Derek Parfit's influential work argued that personal identity might be less determinate than we assume — that what matters in survival is psychological continuity, not strict identity.

These questions are not merely academic. They arise in legal contexts (is a business that changed all employees, leadership, and products still liable for past actions?), in cultural heritage (is a fully restored ancient building the "original"?), and in emerging technology (if a person's mind is gradually uploaded to a computer, is the result the same person?).`,
    keyPoints: [
      'If every part of something is replaced over time, is it still the same object?',
      'Two competing candidates: the continuously modified version vs. the original materials reassembled',
      'Identity over time requires a criterion: material, continuity, function, or psychological?',
      'Applies to personal identity: are you the same person as your childhood self?',
      'Locke: personal identity = psychological continuity (memories and consciousness)',
      "Parfit: personal identity may be less determinate than we assume — continuity is what matters",
    ],
    evaluationGuide:
      `The explanation must capture: (1) the paradox clearly — gradual replacement until nothing original remains, (2) the competing intuitions about what confers identity, (3) at least one extension to personal identity or real-world application. Good explanations make the listener feel the genuine puzzle — both "obviously the same ship" and "obviously not" intuitions are reasonable. Red flags: claiming the paradox has an obvious answer, or failing to distinguish it from simple questions about change.`,
  },
  {
    id: 'cognitive-dissonance',
    title: 'Cognitive Dissonance',
    field: 'Psychology',
    category: 'Social Psychology',
    difficulty: 2,
    icon: '🧠',
    shortDescription:
      `The mental discomfort of holding contradictory beliefs or acting against your values — and the powerful mental gymnastics we use to resolve it, often by changing beliefs rather than behavior.`,
    conceptSummary: `Cognitive dissonance, introduced by Leon Festinger in 1957, describes the psychological discomfort experienced when a person holds two or more contradictory beliefs, or when their behavior contradicts their beliefs. The discomfort motivates people to reduce the inconsistency — but crucially, the most common resolution is not changing behavior but rationalizing or changing beliefs.

Festinger's famous 1959 experiment illustrated this vividly. Participants performed a boring task for an hour, then were paid either $1 or $20 to tell the next participant the task was interesting. Later, those paid $20 said the task was boring. But those paid only $1 said it was actually interesting. The $1 group had insufficient external justification for lying, so they resolved the dissonance by convincing themselves the task was not so bad. The $20 group could attribute their behavior to the money, so no attitude change was needed.

Cognitive dissonance appears everywhere. Smokers who know smoking causes cancer develop beliefs minimizing their personal risk. People who make costly, irreversible decisions (buying an expensive car, choosing a college) tend to rate their choice as better afterward than before — post-decision rationalization. Members of groups who make large sacrifices for their beliefs tend to value those beliefs more strongly, not less, after the sacrifice.

The theory has enormous practical implications. It explains why simply providing accurate information often fails to change behavior — if the information conflicts with existing beliefs, people are more likely to rationalize it away. It also explains attitude change through behavior: if you can get someone to act in a certain way, their attitudes will often shift to match, because inconsistency is uncomfortable. This is the basis of the foot-in-the-door persuasion technique.`,
    keyPoints: [
      "Cognitive dissonance: discomfort from contradictory beliefs or acting against one's values",
      'People reduce dissonance by changing beliefs, not just behavior — the path of least resistance',
      "Festinger's $1/$20 experiment: insufficient justification leads to attitude change",
      'Post-decision rationalization: after a choice, we inflate its value to reduce dissonance',
      'Providing accurate information often fails — people rationalize away conflicting evidence',
      'Foot-in-the-door: small commitments shift attitudes, making larger ones easier',
    ],
    evaluationGuide:
      `The explanation must capture: (1) the discomfort of holding contradictory beliefs or acting against beliefs, (2) people primarily reduce this discomfort by rationalizing or changing beliefs, (3) at least one concrete example. Good analogies: the fox and the sour grapes, or a smoker's mental gymnastics. Red flags: saying cognitive dissonance means simple confusion, or claiming it only applies to major decisions.`,
  },
  {
    id: 'confirmation-bias',
    title: 'Confirmation Bias',
    field: 'Psychology',
    category: 'Cognitive Psychology',
    difficulty: 1,
    icon: '🔍',
    shortDescription:
      'Our tendency to seek, interpret, and remember information in ways that confirm what we already believe — one of the most pervasive and consequential cognitive biases.',
    conceptSummary: `Confirmation bias is the tendency to search for, interpret, favor, and recall information in a way that confirms existing beliefs, while giving disproportionately less attention to contradicting information. It is one of the most thoroughly documented cognitive biases, affecting scientists, doctors, judges, investors, and everyone else.

The bias operates at multiple stages. In information search, people selectively seek sources that confirm their views — choosing news outlets and social media that share their beliefs, creating echo chambers. In interpretation, people apply higher scrutiny to contradicting evidence ("motivated skepticism") and accept confirming evidence uncritically. In memory, people better recall events that confirm their existing views. Each stage amplifies the bias.

Peter Wason's 1960 card-selection task demonstrated the bias elegantly. Participants see four cards (showing 2, 7, A, D) and the rule "if a card has a vowel on one side, it has an even number on the other." They must choose which cards to flip to test the rule. Most choose A (correct) and 2 (wrong — an odd number behind 2 does not violate the rule). Almost nobody chooses 7 (correct — a vowel behind 7 would falsify the rule). People look for confirmation, not falsification, even when falsification is required for logical testing.

Confirmation bias has serious consequences. It contributes to maintaining false beliefs despite contradictory evidence, polarizes political discourse, leads to medical misdiagnosis (doctors may anchor on an initial diagnosis and notice only confirming symptoms), and undermines scientific reasoning (which requires actively seeking disconfirming evidence). Combating it requires deliberate effort: generating alternative hypotheses, seeking criticism from opponents, and practicing "steel-manning" — constructing the strongest possible case for the opposing view.`,
    keyPoints: [
      'Preferentially seeking, interpreting, and remembering information that confirms existing beliefs',
      'Operates simultaneously in information search, interpretation, and memory',
      "Wason's card task: people seek confirming evidence rather than falsifying evidence",
      'Creates echo chambers, polarizes discourse, and maintains false beliefs',
      'Leads to anchoring in medical diagnosis and motivated skepticism toward contradicting evidence',
      'Countered by actively seeking disconfirming evidence and steel-manning opposing views',
    ],
    evaluationGuide:
      `The explanation must capture: (1) we selectively notice and remember confirming evidence over disconfirming evidence, (2) this is an automatic cognitive process, not deliberate dishonesty, (3) at least one concrete example. Good analogies: only seeing cars that match yours after buying one, or horoscopes that seem accurate because we remember hits and forget misses. Red flags: confusing confirmation bias with simple stubbornness, or claiming it only affects unintelligent people.`,
  },
];

export const FIELDS = ['All', ...new Set(SUBJECTS.map((s) => s.field))];

export const getSubjectById = (id) => SUBJECTS.find((s) => s.id === id);

export const getDailySubject = () => {
  const dayOfYear = Math.floor(
    (new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
  );
  return SUBJECTS[dayOfYear % SUBJECTS.length];
};
