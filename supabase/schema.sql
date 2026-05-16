-- ============================================================
-- Feynma — Supabase Schema
-- Run this in: Supabase Dashboard > SQL Editor > New Query
-- ============================================================

-- ── subjects ────────────────────────────────────────────────
create table if not exists public.subjects (
  id               text primary key,
  title            text not null,
  field            text not null,
  category         text,
  difficulty       int  not null default 3,
  icon             text,
  short_description  text,
  concept_summary    text,
  key_points         jsonb default '[]'::jsonb,
  evaluation_guide   text,
  created_at       timestamptz default now()
);

alter table public.subjects enable row level security;

-- Anyone (including anon) can read subjects
create policy "subjects are public"
  on public.subjects for select
  using (true);

-- ── sessions ────────────────────────────────────────────────
create table if not exists public.sessions (
  id            text primary key,
  user_id       uuid not null references auth.users(id) on delete cascade,
  subject_id    text,
  subject_title text,
  score         int     not null default 0,
  passed        boolean not null default false,
  mode          text    not null default 'text',
  transcript    text,
  evaluation    jsonb,
  date          timestamptz default now(),
  created_at    timestamptz default now()
);

alter table public.sessions enable row level security;

-- Users can only read/write their own sessions
create policy "users manage own sessions"
  on public.sessions for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ── indexes ─────────────────────────────────────────────────
create index if not exists sessions_user_id_date_idx
  on public.sessions (user_id, date desc);

-- ============================================================
-- Seed: subjects data
-- ============================================================

insert into public.subjects
  (id, title, field, category, difficulty, icon, short_description, concept_summary, key_points, evaluation_guide)
values

('vlbi', 'Very Long Baseline Interferometry', 'Physics', 'Astrophysics', 4, '📡',
$$Using radio telescopes spread across continents — or even Earth itself — to create a virtual telescope the size of a planet.$$,
$$Very Long Baseline Interferometry (VLBI) is a technique in radio astronomy where multiple radio telescopes, separated by thousands of kilometers, simultaneously observe the same cosmic object. By recording the exact time each telescope receives a signal and later combining those recordings, scientists can achieve angular resolutions far sharper than any single telescope could produce.

The key insight is borrowed from optics: the resolution of a telescope is limited by its aperture (diameter), not its collecting area. By treating two distant telescopes as the two ends of a single enormous "dish," VLBI achieves a resolution corresponding to a telescope the size of the distance between them — up to the diameter of Earth, or even larger with space-based antennas.

To make this work, each telescope records signals with atomic clock timestamps of extraordinary precision. The recordings are then shipped to a correlator — a supercomputer that searches for matching patterns in the two data streams. The tiny time delay between the signals reveals the direction of the source with incredible precision.

The most famous application of VLBI was the Event Horizon Telescope project, which produced the first-ever image of a black hole shadow in 2019. VLBI is also used to measure the tiny drift of tectonic plates, monitor Earth's rotation, and track spacecraft in deep space with centimeter accuracy.$$,
'["Multiple telescopes act as a single telescope the size of their separation","Resolution improves with longer baselines, not with individual dish size","Atomic clocks synchronize signal recordings across thousands of kilometers","A correlator supercomputer combines the data to extract information","Used to image the M87 black hole in 2019 (Event Horizon Telescope)","Also measures continental drift and Earth orientation to millimeter precision"]'::jsonb,
$$The explanation must capture: (1) the basic idea that multiple telescopes work together like one giant telescope, (2) why the separation (baseline) matters for sharpness/resolution, (3) at least one real application. Good explanations will use analogies like two ears for direction-finding or two eyes for depth perception. Red flags: unexplained use of "interferometry", "baseline", "correlation", or "angular resolution" without defining them.$$),

('quantum-entanglement', 'Quantum Entanglement', 'Physics', 'Quantum Mechanics', 5, '🔗',
$$Two particles sharing a quantum connection so that measuring one instantly determines the state of the other, no matter the distance.$$,
$$Quantum entanglement occurs when two or more particles interact in such a way that their quantum states cannot be described independently — they form a single quantum system. Once entangled, the particles remain correlated even when separated by vast distances. Measuring a property of one particle (like its spin) instantaneously determines the corresponding property of the other.

What makes entanglement strange is that before measurement, neither particle has a definite value — they exist in a superposition of possibilities. The act of measuring one particle collapses the joint quantum state and "decides" both outcomes simultaneously. Einstein famously called this "spooky action at a distance" and believed it implied quantum mechanics was incomplete.

John Bell formulated a set of inequalities in 1964 to test whether this correlation could be explained by classical "hidden variables" — some predetermined information the particles carry. Experiments, starting with Alain Aspect's work in 1982 and culminating in loophole-free tests in 2015, showed Bell's inequalities are violated, confirming that quantum mechanics really does involve non-local correlations.

Crucially, entanglement cannot be used to transmit information faster than light, because the measurement outcomes on each end are individually random — only by comparing both results (through a classical channel) do the correlations become apparent. Entanglement is, however, the resource that powers quantum cryptography and quantum computing.$$,
'["Entangled particles share one quantum state — they cannot be described independently","Measuring one particle instantly determines the outcome for the other","Before measurement, neither particle has a definite value (superposition)","Bell tests have experimentally confirmed these correlations are genuinely non-local","Cannot transmit information faster than light — results are locally random","Powers quantum cryptography (QKD) and quantum computing"]'::jsonb,
$$The explanation must capture: (1) two particles connected so measuring one affects the other, (2) the correlation appears regardless of distance, (3) this is not classical correlation or pre-agreed outcomes. Good explanations use analogies like magic dice or correlated gloves. Red flags: claiming information travels faster than light, confusing entanglement with teleportation of matter, or treating it as classical correlation.$$),

('hawking-radiation', 'Hawking Radiation', 'Physics', 'Astrophysics', 5, '⚫',
$$Black holes slowly evaporate by emitting thermal radiation — a quantum effect that Stephen Hawking predicted in 1974.$$,
$$Hawking radiation is a theoretical prediction that black holes emit thermal radiation due to quantum effects near the event horizon, causing them to slowly lose mass and eventually evaporate. It was proposed by Stephen Hawking in 1974 by combining principles of quantum field theory with general relativity.

The mechanism can be understood through virtual particle pairs. In quantum field theory, the vacuum is not truly empty — pairs of virtual particles and antiparticles constantly pop into existence and annihilate. Near a black hole's event horizon, one particle of a pair can fall in while the other escapes. From the perspective of an outside observer, the black hole has emitted a real particle. The energy for this comes from the black hole's gravitational field, reducing its mass.

The radiation is thermal, meaning it has a specific temperature inversely proportional to the black hole's mass: smaller black holes are hotter and radiate faster. A stellar-mass black hole has a temperature of about 60 billionths of a Kelvin — far too cold to detect against the cosmic microwave background. Only theorized micro black holes (if they exist) would be hot enough to radiate detectably.

The full evaporation of a black hole raises the "information paradox": quantum mechanics says information cannot be destroyed, but an evaporating black hole appears to destroy all information about what fell in. Resolving this tension remains one of the deepest open problems in theoretical physics.$$,
'["Black holes emit thermal radiation and slowly evaporate due to quantum effects","Virtual particle pairs near the event horizon: one escapes, one falls in","Temperature is inversely proportional to mass — smaller black holes are hotter","Energy comes from the black hole itself, reducing its mass over time","Stellar-mass black holes are far too cold to detect with current technology","Raises the unsolved \"information paradox\" — what happens to information?"]'::jsonb,
$$The explanation should capture: (1) black holes can shrink/evaporate, (2) this is a quantum effect at the edge of the black hole, (3) smaller black holes radiate faster/hotter. Good explanations explain the virtual particle analogy or the general idea without claiming to have a complete derivation. Red flags: saying matter physically "leaks" through the horizon, or confusing Hawking radiation with accretion disk emissions.$$),

('bose-einstein-condensate', 'Bose-Einstein Condensate', 'Physics', 'Quantum Mechanics', 4, '🧊',
$$A fifth state of matter where particles are cooled to near absolute zero and collapse into a single quantum state, behaving as one entity.$$,
$$A Bose-Einstein Condensate (BEC) is a state of matter that forms when certain types of particles (bosons) are cooled to temperatures extremely close to absolute zero (−273.15 °C). At these temperatures, the particles lose their individual identities and collapse into the lowest energy quantum state, forming a single coherent quantum entity.

Normally, particles occupy a range of energy levels. But quantum mechanics tells us that identical bosons prefer to occupy the same state — this is known as Bose statistics, unlike fermions (like electrons) which obey the Pauli exclusion principle and must occupy different states. At ultra-cold temperatures, this preference becomes overwhelming: nearly all particles pile into the ground state.

The result is a macroscopic quantum object — a blob of thousands or millions of atoms that all behave as one. The condensate exhibits phenomena like superfluidity (flowing with zero viscosity) and interference patterns you would expect from a single wave. It is quantum mechanics made visible at a human scale.

Einstein and Bose predicted this in 1925, but it was not created experimentally until 1995, when Eric Cornell and Carl Wieman cooled rubidium atoms to 170 nanokelvin using laser cooling and magnetic trapping — work that earned them the 2001 Nobel Prize. BECs are now a frontier tool for studying quantum physics, building precision sensors, and exploring exotic phenomena like superfluidity and quantum simulation.$$,
'["Bosons cooled near absolute zero collapse into the same lowest-energy quantum state","Unlike fermions, bosons can all occupy the same state simultaneously","The condensate behaves as a single quantum entity — a macroscopic quantum object","Exhibits superfluidity: flows without friction or viscosity","First created experimentally in 1995, predicted theoretically in 1925","Used in precision measurement, quantum simulation, and fundamental physics research"]'::jsonb,
$$The explanation must capture: (1) extreme cooling brings particles together into one quantum state, (2) they lose individuality and act as one, (3) this produces strange properties like frictionless flow. Good explanations use analogies like soldiers marching in perfect sync. Red flags: confusing BEC with regular freezing/solidification, or confusing bosons with all particles.$$),

('crispr', 'CRISPR-Cas9 Gene Editing', 'Biology', 'Genetics', 3, '✂️',
$$A molecular "find and replace" tool that lets scientists edit the DNA of any living organism with extraordinary precision.$$,
$$CRISPR-Cas9 is a gene-editing technology adapted from a natural defense mechanism found in bacteria. It consists of two components: a guide RNA (gRNA) that acts as a GPS system, leading the complex to a specific sequence in the genome, and the Cas9 protein, which acts as molecular scissors to cut the DNA at that exact location.

Bacteria originally developed CRISPR as an immune system. When a virus infects a bacterium, the bacterium can store a snippet of the viral DNA in its own genome as a "memory." If the same virus attacks again, the bacterium produces guide RNA matching the viral sequence. The Cas9 protein follows this guide, finds the matching sequence in the viral DNA, and cuts it — neutralizing the threat.

Scientists Jennifer Doudna and Emmanuelle Charpentier realized in 2012 that this system could be reprogrammed: by designing a custom guide RNA matching any DNA sequence you choose, you can direct Cas9 to cut at any point in any genome. When the cell repairs the cut, you can either disrupt a gene (knock it out) or insert new DNA at that exact location.

The implications are enormous. CRISPR has been used to create disease-resistant crops, develop new cancer therapies, potentially cure genetic diseases like sickle cell anemia, and engineer organisms for research. It is faster, cheaper, and more precise than previous gene-editing techniques, putting the ability to edit life's blueprint within reach of thousands of labs worldwide.$$,
'["Guide RNA acts as GPS — directs the system to a specific DNA sequence","Cas9 protein cuts the DNA at the target location like molecular scissors","Adapted from a natural bacterial immune system against viruses","The cell repair mechanism can disrupt or insert genes after the cut","Dramatically cheaper and faster than previous gene editing methods","Applications: disease treatment, crop improvement, research, diagnostics"]'::jsonb,
$$The explanation must capture: (1) a guide RNA finds a specific DNA location, (2) Cas9 cuts it, (3) you can then change the gene. Good explanations use "find and replace" or "GPS + scissors" analogies. Red flags: saying CRISPR directly inserts DNA without mentioning the cut-and-repair mechanism, or confusing guide RNA with the Cas9 protein.$$),

('protein-folding', 'The Protein Folding Problem', 'Biology', 'Biochemistry', 4, '🧬',
$$How a chain of amino acids spontaneously folds into a precise 3D shape — a shape that determines everything about what the protein does.$$,
$$Proteins are the molecular machines of life — enzymes that catalyze reactions, structural components like collagen, and signaling molecules like insulin. A protein is essentially a long chain of amino acids, and its function is determined almost entirely by its three-dimensional shape. But how does a linear chain "know" how to fold into that precise shape?

This is the protein folding problem. A protein chain of 100 amino acids has an astronomically large number of possible conformations. If it sampled all of them randomly, it would take longer than the age of the universe to find the correct fold. Yet in reality, proteins fold in microseconds to milliseconds. This paradox, formulated by Cyrus Levinthal in 1969, drove decades of research into how proteins navigate folding so quickly.

The answer lies in the chemistry of the amino acids themselves. Hydrophobic (water-repelling) amino acids tend to cluster in the protein's interior away from water, while hydrophilic ones stay on the surface. This, combined with hydrogen bonds, van der Waals forces, and electrostatic interactions, creates an energy landscape that funnels the chain toward its lowest-energy, stable shape.

Predicting this final shape from the amino acid sequence alone was considered one of biology's grand challenges. In 2020, DeepMind's AlphaFold AI system solved it to near-experimental accuracy, a breakthrough that has accelerated drug discovery and our understanding of countless biological processes.$$,
'["A protein''s 3D shape determines its biological function entirely","Linear amino acid chain folds spontaneously into a precise 3D structure","Levinthal''s paradox: random search would be impossibly slow — folding must follow a pathway","Hydrophobic collapse drives folding: water-repelling regions cluster in the core","Energy landscape: chain follows a funnel toward the lowest-energy stable shape","AlphaFold (DeepMind, 2020) solved the prediction problem using AI"]'::jsonb,
$$The explanation must capture: (1) proteins fold from a chain into a 3D shape that determines function, (2) this happens quickly despite huge number of possibilities, (3) chemistry of amino acids drives the folding. Good explanations use analogies like origami or a Rubik's cube that solves itself. Red flags: claiming DNA directly creates 3D structures (it codes amino acid sequences, not folding).$$),

('epigenetics', 'Epigenetics', 'Biology', 'Genetics', 3, '🎛️',
$$How genes get switched on or off without changing the DNA sequence — controlled by chemical tags that are influenced by environment and experience.$$,
$$Epigenetics refers to changes in gene expression that do not involve alterations to the underlying DNA sequence. Think of DNA as the hardware of a computer: epigenetics is the software that decides which programs run and which stay dormant. The same genetic code can produce very different outcomes depending on which genes are expressed.

The most studied epigenetic mechanisms involve chemical modifications to DNA and to the histone proteins around which DNA is wrapped. DNA methylation — the addition of a methyl group to specific DNA regions — typically silences genes by making them physically inaccessible to the cell's transcription machinery. Histone modifications change how tightly DNA is packed: loosely packed DNA is accessible and expressed, tightly packed DNA is silenced.

These epigenetic marks are dynamic. They can be influenced by diet, stress, toxins, exercise, and even social environment. Some marks are erased and reset during reproduction, but others can persist across generations — a phenomenon called transgenerational epigenetic inheritance. For example, studies on the Dutch Hunger Winter of 1944-45 showed that nutritional stress affected the health of children and grandchildren of those who experienced famine.

Epigenetics explains why identical twins become more different over time despite sharing the same DNA, and why a single genome can produce 200 distinct cell types in the human body — neurons, muscle cells, and liver cells all carry identical DNA but express completely different genes.$$,
'["Epigenetics changes gene expression without altering the DNA sequence","DNA methylation silences genes by blocking transcription","Histone modification controls how tightly DNA is packed (accessible vs. silenced)","Environmental factors (diet, stress, toxins) alter epigenetic marks","Some marks can be inherited across generations","Explains why identical twins diverge and how 200 cell types arise from one genome"]'::jsonb,
$$The explanation must capture: (1) genes can be switched on/off without changing DNA, (2) chemical tags on DNA or histones control this, (3) environment can alter these tags. Good analogies: light dimmers, software on the same hardware, sticky notes on a recipe book. Red flags: confusing epigenetics with mutation (DNA change), or claiming lifestyle changes rewrite DNA.$$),

('godels-theorems', 'Gödel''s Incompleteness Theorems', 'Mathematics', 'Logic', 5, '♾️',
$$Any sufficiently powerful mathematical system contains true statements that cannot be proven within that system — and cannot prove its own consistency.$$,
$$In 1931, Kurt Gödel published two theorems that shook the foundations of mathematics. The First Incompleteness Theorem states that any consistent formal system powerful enough to describe basic arithmetic contains statements that are true but cannot be proven within that system. The Second states that such a system cannot prove its own consistency.

To prove this, Gödel invented a brilliant technique: he encoded mathematical statements as numbers, allowing mathematics to "talk about itself." He then constructed a mathematical analog of the Liar's Paradox: a statement that essentially says "This statement cannot be proven." If the system is consistent, it cannot prove this statement (otherwise it would be inconsistent), so the statement is true but unprovable.

This devastated Hilbert's Program — David Hilbert's early 20th-century project to place all of mathematics on a finite, complete, and consistent set of axioms. Gödel showed that completeness and consistency cannot coexist in any sufficiently expressive formal system.

Crucially, incompleteness does not mean mathematics is broken or useless. It means there are inherent limits to what any formal axiomatic system can capture. We can always extend our axioms to prove previously unprovable statements — but then new unprovable statements appear. No finite set of rules can ever fully capture all mathematical truth. The theorem has profound implications for computer science, through its connection to the Halting Problem, and for philosophy of mind, through debates about whether human reasoning transcends formal systems.$$,
'["Any consistent system powerful enough for arithmetic contains unprovable true statements","No such system can prove its own consistency","Gödel encoded statements as numbers so math could \"talk about itself\"","The key construction is a self-referential statement: \"This statement is unprovable\"","Refuted Hilbert''s Program to fully axiomatize all mathematics","Related to the Halting Problem in computer science (Turing)"]'::jsonb,
$$The explanation must capture: (1) there are true mathematical statements that cannot be proven, (2) no formal system can completely describe all mathematical truth, (3) this is not about human limitations but inherent logical limits. Good explanations reference the self-referential "unprovable" statement idea or Liar's paradox analogy. Red flags: saying mathematics is "wrong" or "broken", or claiming specific statements like the Riemann Hypothesis are unprovable.$$),

('fourier-transform', 'The Fourier Transform', 'Mathematics', 'Analysis', 4, '🌊',
$$A mathematical tool that decomposes any signal into the pure frequency components (sine waves) that make it up — translating between time and frequency domains.$$,
$$The Fourier Transform is a mathematical operation that takes a signal (such as a sound wave, image, or electrical signal) and breaks it down into its constituent frequencies — the individual pure tones or oscillations that combine to produce the original signal. It converts a representation in the "time domain" (amplitude over time) to the "frequency domain" (which frequencies are present and at what strength).

The intuition comes from music: a chord played on a piano is a combination of multiple pure notes. If you recorded that chord as a waveform, it would look like a complicated squiggle. The Fourier Transform extracts the individual notes — their frequencies and amplitudes — from that squiggle. Running the transform in reverse (the inverse Fourier Transform) reconstructs the original chord perfectly.

Mathematically, the key insight due to Jean-Baptiste Joseph Fourier is that any periodic (repeating) signal can be represented as a sum of simple sine and cosine waves of different frequencies, amplitudes, and phases. Generalized to non-periodic functions, it applies to essentially any well-behaved signal.

The Fast Fourier Transform (FFT) algorithm, discovered by Cooley and Tukey in 1965, computes the Fourier Transform in O(n log n) instead of O(n²) operations, making it practical for digital systems. Today the Fourier Transform is everywhere: MP3 audio compression, JPEG image compression, noise cancellation headphones, MRI imaging, wireless communication (OFDM), and spectrum analysis.$$,
'["Decomposes a signal into its constituent frequency components","Translates between time domain and frequency domain","Any periodic signal is a sum of sine/cosine waves (Fourier''s insight)","The inverse transform perfectly reconstructs the original signal","FFT algorithm makes it computationally practical (O(n log n))","Applications: MP3, JPEG, MRI, noise cancellation, radio communications"]'::jsonb,
$$The explanation must capture: (1) breaking a complex signal into simple frequency components, (2) the music/chord analogy or similar, (3) at least one real application. Good explanations use the "decomposing a chord into individual notes" analogy or light through a prism. Red flags: confusing the Fourier Transform with just "averaging" a signal, or saying it "removes frequencies" rather than identifying them.$$),

('p-vs-np', 'The P vs NP Problem', 'Mathematics', 'Computational Complexity', 5, '🧩',
$$One of the great unsolved problems in mathematics: if checking a solution is easy, does that mean finding the solution must also be easy?$$,
$$P vs NP is one of the seven Millennium Prize Problems, with a $1 million prize for solving it. It asks: is every problem whose solution can be quickly verified also solvable quickly? "Quickly" means in polynomial time — time that grows as n^k for some constant k as the problem size n grows, rather than exponentially.

P (Polynomial time) is the class of problems that can be solved efficiently. Sorting a list, finding the shortest path between two points, or multiplying numbers are all in P. NP (Nondeterministic Polynomial time) is the class of problems where, given a candidate solution, you can verify whether it is correct efficiently — even if finding the solution in the first place might take exponential time.

The classic example is the Traveling Salesman Problem: given a set of cities, find the shortest route visiting all of them. Given a specific route, checking its total distance is trivial. But finding the optimal route requires checking an exponentially growing number of permutations. This problem is NP-complete — among the hardest in NP.

The question is whether P = NP: does the ability to verify a solution quickly imply you can also find one quickly? Most computer scientists believe P ≠ NP — that there are genuinely hard problems. If P = NP, modern cryptography (which depends on factoring large numbers being hard) would collapse, AI would become dramatically more powerful, and many optimization problems would become tractable overnight.$$,
'["P: problems solvable quickly (polynomial time)","NP: problems whose solutions can be verified quickly","P is a subset of NP — but does P = NP? That''s the open question","NP-complete problems are the hardest in NP (e.g., Traveling Salesman, SAT)","Most researchers believe P ≠ NP, but no proof exists","If P = NP: cryptography breaks, optimization explodes, AI transforms"]'::jsonb,
$$The explanation must capture: (1) distinction between solving a problem and checking a solution, (2) the question asks whether these are fundamentally different levels of difficulty, (3) why it matters practically. Good analogies: finding a key vs. checking if a key fits a lock. Red flags: claiming P = NP has been proven, confusing NP with "unsolvable", or saying NP means "non-polynomial".$$),

('chaos-theory', 'Chaos Theory', 'Mathematics', 'Dynamical Systems', 3, '🦋',
$$Deterministic systems can produce unpredictable behavior — tiny differences in starting conditions lead to wildly different outcomes over time.$$,
$$Chaos theory studies how deterministic systems — ones governed by exact mathematical rules with no randomness — can nonetheless produce behavior that appears random and is practically impossible to predict long-term. The key concept is sensitive dependence on initial conditions, popularly known as the "butterfly effect": a butterfly flapping its wings in Brazil could, in principle, set off a chain of atmospheric events leading to a tornado in Texas.

Meteorologist Edward Lorenz stumbled upon chaos in 1961 while running weather simulations. He restarted a simulation from the middle using a printout rounded to three decimal places instead of the computer's six decimal places. Rather than getting nearly identical results, the simulation rapidly diverged into a completely different weather pattern. The tiny difference in starting conditions (0.000127) had cascaded into entirely different behavior.

Chaotic systems are not random — they follow strict rules and are fully deterministic. But they are exquisitely sensitive: even an uncertainty of 0.000000001 in the initial conditions will, after enough time, completely overwhelm any prediction. This is why weather forecasting beyond 10-14 days is fundamentally impossible, not merely a matter of better computers.

Chaotic attractors — the geometric objects that chaotic systems trace in phase space — often have fractal structure. The Lorenz attractor, shaped like a butterfly, traces endless orbits that never repeat but are always bounded. Chaos appears everywhere: in the double pendulum, cardiac rhythms, population dynamics, climate, and the long-term orbits of planets.$$,
'["Deterministic (rule-following) systems can produce unpredictable long-term behavior","Sensitive dependence on initial conditions: tiny differences grow exponentially","The butterfly effect: small causes can have large, unforeseen consequences","Chaos is not randomness — it''s extreme sensitivity to starting conditions","Long-range weather forecasting is fundamentally limited, not just technologically","Chaotic systems trace fractals in phase space (e.g., the Lorenz attractor)"]'::jsonb,
$$The explanation must capture: (1) small differences in starting conditions lead to dramatically different outcomes, (2) the system follows exact rules but is unpredictable in practice, (3) real-world example like weather. Good explanations reference the butterfly effect or Lorenz's weather simulation. Red flags: claiming chaotic systems are random, or saying chaos means "anything can happen for any reason".$$),

('neural-networks', 'Neural Networks & Deep Learning', 'Computer Science', 'Artificial Intelligence', 3, '🧠',
$$Layers of interconnected nodes that learn patterns from data by adjusting the strength of connections — loosely inspired by how neurons work in the brain.$$,
$$A neural network is a computational system loosely inspired by the brain, designed to recognize patterns in data. It consists of layers of artificial "neurons" — mathematical functions that take inputs, multiply them by weights (strengths), sum them up, and pass the result through an activation function. The network learns by adjusting those weights through a process called backpropagation.

The typical structure has an input layer (receiving raw data like pixel values or word tokens), one or more hidden layers (extracting increasingly abstract features), and an output layer (producing the prediction). Early layers might detect edges in an image; middle layers, shapes; later layers, specific objects. This hierarchical feature extraction is why "deep" (many-layered) networks are so powerful.

Training works by showing the network labeled examples, comparing its output to the correct answer, and computing the error. The backpropagation algorithm calculates how much each weight contributed to the error and adjusts all weights slightly in the direction that reduces it — this is gradient descent. Repeat millions of times over millions of examples, and the network's weights encode the patterns in the data.

Modern deep learning, powered by GPUs and massive datasets, underpins virtually all of today's AI breakthroughs: image recognition, speech-to-text, language models like GPT, protein folding with AlphaFold, game-playing with AlphaGo, and drug discovery. The limitation is that networks learn statistical patterns without understanding causality, and require enormous amounts of data and compute.$$,
'["Layers of nodes with adjustable weights that transform inputs into outputs","Learns by adjusting weights to reduce prediction error (gradient descent)","Backpropagation algorithm efficiently calculates how to adjust each weight","Deep networks extract hierarchical features (edges → shapes → objects)","Requires large amounts of training data and computational power","Powers image recognition, speech, language models, and protein folding"]'::jsonb,
$$The explanation must capture: (1) nodes with weighted connections learn from examples, (2) errors are used to adjust the weights (training), (3) layers extract increasingly complex features. Good analogies: a network of switches that adjusts based on how wrong it was. Red flags: saying neural networks "think like humans" or have true understanding, or confusing the network with biological neurons.$$),

('quantum-computing', 'Quantum Computing', 'Computer Science', 'Quantum Information', 4, '⚛️',
$$Computers that exploit quantum superposition and entanglement to perform certain calculations exponentially faster than classical computers.$$,
$$Quantum computers use quantum bits (qubits) instead of classical bits. While a classical bit is always exactly 0 or 1, a qubit can be in a superposition — a combination of 0 and 1 simultaneously until measured. This is not just "storing two values at once" but a fundamentally different computational model.

The real power comes from two quantum phenomena. Superposition allows n qubits to represent 2^n states simultaneously — 50 qubits can represent over a quadrillion states at once. Entanglement creates correlations between qubits that have no classical equivalent, allowing quantum algorithms to exploit interference: amplifying paths leading to correct answers and canceling paths leading to wrong ones.

The result is that for specific problems, quantum algorithms can be exponentially faster than the best known classical algorithms. Shor's algorithm can factor large numbers exponentially faster than classical methods — threatening RSA encryption. Grover's algorithm searches an unsorted database in √N steps rather than N. Quantum simulation can model molecular chemistry that would take classical supercomputers longer than the universe's age.

Current quantum computers are noisy and error-prone ("NISQ" devices). Maintaining qubit coherence (preventing them from interacting with the environment and collapsing) is the central engineering challenge. Quantum error correction requires many physical qubits to protect one logical qubit. Fault-tolerant, large-scale quantum computers remain a future goal, but the potential implications for cryptography, drug discovery, and optimization are profound.$$,
'["Qubits can exist in superposition of 0 and 1, unlike classical bits","n qubits represent 2^n states simultaneously","Quantum algorithms use interference to amplify correct answers","Shor''s algorithm factors numbers exponentially faster — threatens RSA encryption","Grover''s algorithm searches in √N steps vs classical N steps","Current hardware is noisy; decoherence is the main engineering challenge"]'::jsonb,
$$The explanation must capture: (1) qubits can be in multiple states simultaneously (superposition), (2) this enables certain calculations to explore many possibilities at once, (3) not universally faster — only for specific problem types. Red flags: claiming quantum computers solve all problems faster, confusing superposition with "trying all answers simultaneously and choosing the right one", or saying qubits are just "both 0 and 1 at the same time" without mentioning measurement.$$),

('rsa-cryptography', 'RSA Cryptography', 'Computer Science', 'Cryptography', 3, '🔐',
$$A public-key encryption system whose security depends on the fact that multiplying two large primes is easy, but factoring the product back is computationally hard.$$,
$$RSA (Rivest-Shamir-Adleman) is the most widely used public-key cryptographic system. It solves a fundamental problem: how can two people communicate securely without meeting first to share a secret key? The answer is the public-key paradigm: everyone has two keys — a public key that anyone can use to encrypt messages, and a private key that only you hold to decrypt them.

The security of RSA rests on a mathematical asymmetry: multiplying two large prime numbers together is computationally trivial, but factoring the result back into its prime components is extremely hard for sufficiently large numbers. Given two primes p = 61 and q = 53, their product n = 3233 is immediate. But if I give you n = 3233 and ask you to find p and q, you would need to search for factors. For 2048-bit numbers (the standard today), factoring is expected to take longer than the age of the universe on classical computers.

RSA key generation creates a public key (n, e) where n is the product of two large primes and e is a chosen exponent, and a private key d mathematically linked to e through the factoring relationship. Encrypting a message means raising it to the power e modulo n — a calculation anyone can do with the public key. Decrypting requires raising to the power d modulo n — which only works with the private key.

RSA secures HTTPS websites, email, SSH connections, and digital signatures. Its vulnerability to quantum computers (via Shor's algorithm) is driving the development of post-quantum cryptography standards.$$,
'["Public-key system: public key encrypts, private key decrypts","Security relies on the difficulty of factoring large numbers","Multiplying primes is easy; factoring the product is hard — an asymmetry","Keys generated from the mathematical relationship between two large primes","Secures HTTPS, email, SSH, and digital signatures","Vulnerable to Shor''s quantum algorithm — driving post-quantum cryptography research"]'::jsonb,
$$The explanation must capture: (1) the public/private key concept — anyone can encrypt, only you can decrypt, (2) security based on factoring difficulty, (3) the asymmetry between multiplication and factoring. Good analogies: a padlock (public key) that anyone can click shut but only you have the key to open. Red flags: confusing RSA with symmetric encryption or saying the public key is secret.$$),

('halting-problem', 'The Halting Problem', 'Computer Science', 'Computability Theory', 4, '🛑',
$$Alan Turing proved in 1936 that no algorithm can determine, for any arbitrary program and input, whether that program will eventually stop or run forever.$$,
$$The Halting Problem, proved undecidable by Alan Turing in 1936, establishes a fundamental limit on what computers can compute. The question is: can we write a program H that takes any program P and its input I, and correctly answers "yes, P will eventually halt (stop)" or "no, P will run forever"? Turing proved that no such program H can exist.

The proof is an elegant diagonalization argument (a technique borrowed from Cantor's proof about infinity). Assume H exists. Now construct a new program D(P) that uses H to determine whether P halts when given itself as input. If H says P will halt, D loops forever. If H says P loops forever, D halts. Now run D on itself as input. If H says D(D) halts, then D(D) loops — contradiction. If H says D(D) loops, then D(D) halts — contradiction. Since H produces a contradiction in either case, H cannot exist.

The Halting Problem is not a quirk of a specific programming language or computer architecture — it applies to all computers that are "Turing complete" (can compute anything computable). This includes all modern general-purpose computers. No upgrade in speed or memory will solve it; it is a mathematical impossibility.

The result has profound implications: there is no general algorithm to verify that software is bug-free (it might loop), no perfect antivirus (you would need to decide if code is malicious), and no omniscient program optimizer. Turing's proof preceded the first actual computers, establishing limits on computation before the machines existed.$$,
'["No program can determine for every program/input pair whether it halts or loops forever","Proved undecidable by Turing in 1936 using a self-referential contradiction","The proof constructs a program that contradicts any hypothetical halt-detector","Applies to all Turing-complete systems — no hardware improvement can solve it","Implies no general bug checker, perfect antivirus, or complete program verifier is possible","Related to Gödel''s incompleteness theorems — both are instances of self-reference limits"]'::jsonb,
$$The explanation must capture: (1) the basic question — can you always predict if a program stops?, (2) the answer is no — no program can determine this in general, (3) the proof uses a self-referential contradiction. Good explanations describe the contradiction: a program that does the opposite of what the halt-detector predicts. Red flags: saying specific programs can't be analyzed (only that the general case is impossible), or calling it a hardware limitation.$$),

('nash-equilibrium', 'Nash Equilibrium', 'Economics', 'Game Theory', 3, '🎲',
$$A stable outcome in strategic interactions where no player can improve their result by changing their strategy, given everyone else's choices.$$,
$$A Nash Equilibrium, introduced by mathematician John Nash in 1950, is a state in a strategic interaction (a "game") where no participant can benefit by unilaterally changing their strategy, assuming all other participants keep theirs constant. It describes a kind of stable standoff — everyone is playing their best response to everyone else's actions.

The classic illustration is the Prisoner's Dilemma: two suspects are interrogated separately. If both stay silent, both get 1 year. If both confess, both get 3 years. If one confesses and the other does not, the confessor goes free and the silent one gets 5 years. The Nash Equilibrium is both confessing — not because it is the best collective outcome, but because each prisoner, reasoning about the other's likely action, finds confessing is always the safer choice. The equilibrium is stable even though mutual silence would be better for both.

Nash proved that every finite game with mixed strategies (probabilistic choices) has at least one equilibrium. This theorem earned him the 1994 Nobel Prize in Economics.

Nash Equilibria appear throughout economics, politics, biology, and computer science. The tragedy of the commons (overfishing, pollution), arms races, pricing strategies, and even evolutionary stable strategies in biology all follow Nash equilibrium logic. The concept also shows that rational individual behavior can lead to collectively suboptimal outcomes — a key insight for policy design.$$,
'["A state where no player can improve by changing their strategy unilaterally","Each player''s strategy is a \"best response\" to all other players'' strategies","The Prisoner''s Dilemma illustrates equilibrium that is bad for the collective","Nash proved every finite game has at least one equilibrium (in mixed strategies)","Rational individual choices can produce collectively suboptimal outcomes","Applications: economics, arms races, auctions, evolutionary biology"]'::jsonb,
$$The explanation must capture: (1) a stable outcome where no player wants to change given what others are doing, (2) it doesn't mean everyone is happy — just that no one has incentive to deviate, (3) an example like Prisoner's Dilemma or traffic. Good analogies: "no one wants to be the only one to change" or a traffic gridlock where no one can improve by changing lanes. Red flags: saying Nash Equilibrium means the best outcome for everyone.$$),

('neuroplasticity', 'Neuroplasticity', 'Neuroscience', 'Brain Science', 2, '🧠',
$$The brain's ability to reorganize itself by forming and pruning neural connections throughout life in response to experience, learning, and injury.$$,
$$Neuroplasticity refers to the brain's capacity to change its structure and function in response to experience, learning, behavior, environment, or injury. For most of the 20th century, scientists believed the adult brain was largely fixed — neurons were born, wired up, and that structure was permanent. We now know this is wrong. The brain remains remarkably plastic throughout life.

At the cellular level, plasticity happens through changes in synaptic strength (synaptic plasticity), formation of new connections (synaptogenesis), elimination of unused connections (pruning), and in some regions, growth of entirely new neurons (neurogenesis). The famous principle attributed to Donald Hebb is often summarized as: "Neurons that fire together, wire together." Repeated activation of the same neural pathway strengthens it; disused pathways weaken.

Learning a new skill — a musical instrument, a language, a sport — physically changes the brain. London taxi drivers who must memorize thousands of streets develop larger hippocampi (the brain region for spatial navigation). Blind individuals recruited their visual cortex for processing touch and reading Braille. Stroke patients can recover lost functions by routing neural pathways around damaged areas.

This has profound implications for rehabilitation, education, and mental health. The idea that people can literally grow new neural pathways through deliberate practice underpins growth mindset theory and evidence-based rehabilitation after brain injury. However, plasticity is not unlimited — certain developmental windows are critical, and some brain changes are harder to achieve in adulthood.$$,
'["The brain physically changes its structure in response to experience and learning","\"Neurons that fire together, wire together\" — repeated use strengthens connections","Unused connections are pruned; heavily used ones are reinforced","Neurogenesis: new neurons can form in specific brain regions in adults","Examples: taxi driver hippocampus growth, blind people using visual cortex for touch","Underlies rehabilitation after stroke and supports growth mindset theory"]'::jsonb,
$$The explanation must capture: (1) the brain changes physically throughout life, not just in childhood, (2) learning and experience strengthen specific neural connections, (3) at least one real example. Good analogies: mental muscles that get stronger with use, paths in a forest that become wider with use. Red flags: saying neuroplasticity means the brain can change infinitely or regrow any lost function.$$),

('hard-problem-consciousness', 'The Hard Problem of Consciousness', 'Philosophy', 'Philosophy of Mind', 5, '👁️',
$$Why does physical brain activity give rise to subjective experience — to the 'what it's like' to see red, feel pain, or taste coffee?$$,
$$Philosopher David Chalmers coined the term "hard problem of consciousness" in 1995 to describe the deep challenge of explaining why and how physical processes in the brain give rise to subjective experience — what philosophers call qualia or phenomenal consciousness.

There are "easy problems" of consciousness (still difficult scientifically, but in principle tractable): explaining how the brain integrates information, controls behavior, focuses attention, or reports on its own internal states. These can, at least in principle, be explained by identifying the right neural mechanisms. But even if we fully mapped every neuron, synapse, and electrical signal in the brain, the hard problem would remain: why does all that physical processing feel like anything at all? Why isn't there just information processing in the dark, with no subjective inner experience?

Consider seeing the color red. A physicist can describe the wavelength of light (620-750nm). A biologist can trace how photoreceptors activate, signals travel the optic nerve, and visual cortex neurons fire. But none of this explains why there is the specific subjective experience of redness — that particular quality you perceive. You could imagine a philosophical "zombie" — a being physically identical to you who processes information about red light but has no inner experience of it.

The hard problem divides thinkers into camps: physicalists (consciousness is entirely a physical phenomenon we simply don't understand yet), dualists (mind and matter are fundamentally different), panpsychists (consciousness is a fundamental property of the universe, like mass), and illusionists (the subjective "feel" is itself an illusion our brains construct). No consensus exists. It may be the deepest unsolved question in all of science and philosophy.$$,
'["Why does physical brain activity produce subjective experience (qualia)?","\"Easy problems\": explaining brain functions and behaviors (in principle tractable)","\"Hard problem\": why does processing feel like anything at all?","The philosophical zombie thought experiment: could all brain functions occur without experience?","No scientific or philosophical consensus; may require fundamental new concepts","Positions: physicalism, dualism, panpsychism, illusionism"]'::jsonb,
$$The explanation must capture: (1) the distinction between explaining what the brain does vs. why it feels like something, (2) the core puzzle using a concrete example like color perception or pain, (3) why this is considered separate from and harder than explaining neural mechanisms. Good explanations reference the "what it's like" quality (qualia) even without using the word. Red flags: saying we just need better neuroscience to solve it, or confusing with other consciousness questions like awareness or attention.$$),

('gravitational-lensing', 'Gravitational Lensing', 'Physics', 'Astrophysics', 3, '🔭',
$$Massive objects bend the path of light passing near them — acting like natural telescopes that magnify and distort background galaxies and stars.$$,
$$Gravitational lensing occurs when light from a distant object passes close to a massive body (like a galaxy or black hole) and its path is bent by the object's gravitational field. Just as glass lenses bend light through refraction, massive objects bend light through spacetime curvature — a consequence of Einstein's General Theory of Relativity.

Einstein's General Relativity tells us that mass curves the fabric of spacetime, and light travels along the straightest possible paths (geodesics) through that curved spacetime. Near massive objects, those geodesics are curved — so light that passes by a massive galaxy follows a curved trajectory, arriving at Earth from a slightly different direction than it would without the galaxy in the way.

The effect can be dramatic. A galaxy perfectly aligned between us and a more distant object creates an "Einstein ring" — the background object's light is spread into a ring around the foreground galaxy. More commonly, the alignment is imperfect, producing arcs or multiple images of the background object. Even without obvious arcs, measuring the tiny distortions of background galaxy shapes ("weak lensing") reveals the distribution of dark matter in galaxy clusters.

Gravitational lensing serves as both tool and test. It confirmed General Relativity when Eddington observed stars near the Sun during the 1919 solar eclipse. It magnifies distant galaxies we couldn't otherwise see. It reveals dark matter (which bends light but doesn't emit or absorb it). And it enabled the detection of exoplanets through microlensing.$$,
'["Mass curves spacetime; light follows curved paths near massive objects","Acts like a natural lens, magnifying and distorting background sources","Einstein ring: perfect alignment creates a ring of lensed light","Weak lensing: statistical distortions of galaxy shapes map dark matter","First confirmed in Eddington''s 1919 solar eclipse observations","Used to find exoplanets (microlensing), map dark matter, and see distant galaxies"]'::jsonb,
$$The explanation must capture: (1) gravity bends light, (2) this can create magnification or distortion effects, (3) at least one application or consequence. Good analogies: glass lenses or a ball on a rubber sheet bending paths. Red flags: saying light is physically attracted by gravity as if it has mass (Einstein's framing is spacetime curvature, not Newtonian attraction of massless photons).$$),

('molecular-orbital-theory', 'Molecular Orbital Theory', 'Chemistry', 'Quantum Chemistry', 4, '⚗️',
$$Electrons in molecules are not owned by individual atoms but spread across the whole molecule in probability clouds called molecular orbitals.$$,
$$Molecular Orbital (MO) Theory describes the electronic structure of molecules by treating electrons as quantum mechanical waves that spread across the entire molecule, rather than being localized around individual atoms as in simpler models like Lewis structures.

In MO theory, when atoms bond to form a molecule, their atomic orbitals mathematically combine to form new molecular orbitals that belong to the whole molecule. Constructive combination (wavefunctions adding together) produces a bonding orbital with electron density concentrated between the nuclei — lower energy, stabilizing the bond. Destructive combination (wavefunctions canceling) produces an antibonding orbital with a node between the nuclei — higher energy, destabilizing.

Electrons fill molecular orbitals from lowest to highest energy (like filling atomic orbitals), following the Pauli exclusion principle. The bond order — a measure of bond strength — is half the difference between the number of electrons in bonding and antibonding orbitals. A bond order of 1 is a single bond; 2 is a double bond; 0 means no stable bond.

MO theory explains phenomena that simpler models cannot: why O₂ is paramagnetic (attracted to magnetic fields) because two of its electrons occupy separate degenerate antibonding orbitals with parallel spins; why some molecules absorb visible light (UV/visible spectroscopy); why benzene's six electrons are delocalized around the entire ring, giving it unusual stability; and the mechanism of chemical reactions through frontier molecular orbital theory.$$,
'["Electrons in molecules occupy molecular orbitals that span the entire molecule","Atomic orbitals combine to form bonding (stabilizing) and antibonding (destabilizing) MOs","Bond order = (bonding electrons − antibonding electrons) / 2","Explains O₂ paramagnetism, benzene delocalization, and molecular spectra","Electrons fill MOs from lowest energy upward (Aufbau principle)","Frontier MO theory predicts reactivity using HOMO and LUMO orbitals"]'::jsonb,
$$The explanation must capture: (1) electrons spread across the whole molecule, not just between two atoms, (2) bonding vs. antibonding orbitals and their effects, (3) at least one phenomenon this explains that simpler models cannot. Good analogies: waves combining constructively (bigger wave, bonding) or destructively (canceling, antibonding). Red flags: confusing MO theory with Lewis dot structures or valence bond theory.$$)

on conflict (id) do nothing;
