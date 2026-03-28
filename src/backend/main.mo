import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import HttpOutcalls "./http-outcalls/outcall";

persistent actor {
  // =========== Types ===========
  public type Challenge = {
    id : Nat;
    text : Text;
    category : Text;
  };

  public type Affirmation = {
    id : Nat;
    text : Text;
  };

  public type FAQEntry = {
    id : Nat;
    question : Text;
    answer : Text;
  };

  public type BusinessConfig = {
    name : Text;
    persona : Text;
    greeting : Text;
  };

  public type UserProgress = {
    userId : Text;
    streak : Nat;
    totalCompletions : Nat;
    lastCompletionDate : Text;
    completedChallengeIds : [Nat];
  };

  public type ChatMessage = {
    role : Text;
    content : Text;
    timestamp : Int;
    emotion : ?Text;
  };

  public type EmotionResult = {
    emotion : Text;
    intensity : Nat;
    suggestions : [Text];
  };

  // =========== Persistent State ===========
  var nextChallengeId : Nat = 1;
  var nextAffirmationId : Nat = 1;
  var nextFAQId : Nat = 1;
  var businessConfigEntry : ?BusinessConfig = null;

  let challenges : Map.Map<Nat, Challenge> = Map.empty<Nat, Challenge>();
  let affirmations : Map.Map<Nat, Affirmation> = Map.empty<Nat, Affirmation>();
  let faqs : Map.Map<Nat, FAQEntry> = Map.empty<Nat, FAQEntry>();
  let userProgressMap : Map.Map<Text, UserProgress> = Map.empty<Text, UserProgress>();
  let chatHistoryMap : Map.Map<Text, [ChatMessage]> = Map.empty<Text, [ChatMessage]>();

  // =========== Challenges ===========
  public query func getChallenges() : async [Challenge] {
    if (challenges.size() == 0) {
      return [
        { id = 1; text = "Talk to 1 new person today"; category = "social" },
        { id = 2; text = "Take a 10-minute walk outside"; category = "physical" },
        { id = 3; text = "Write 3 things you are grateful for"; category = "mindfulness" },
        { id = 4; text = "Do 5 minutes of deep breathing"; category = "wellness" },
        { id = 5; text = "Send a kind message to a friend"; category = "social" },
      ];
    };
    challenges.values().toArray()
  };

  public func addChallenge(text : Text, category : Text) : async Challenge {
    let id = nextChallengeId;
    nextChallengeId += 1;
    let c = { id; text; category };
    challenges.add(id, c);
    c
  };

  public func updateChallenge(id : Nat, text : Text, category : Text) : async Bool {
    switch (challenges.get(id)) {
      case (null) { false };
      case (?_) {
        challenges.add(id, { id; text; category });
        true
      };
    }
  };

  public func removeChallenge(id : Nat) : async Bool {
    let existed = challenges.get(id) != null;
    challenges.remove(id);
    existed
  };

  // =========== Affirmations ===========
  public query func getAffirmations() : async [Affirmation] {
    if (affirmations.size() == 0) {
      return [
        { id = 1; text = "I am capable of handling anything that comes my way." },
        { id = 2; text = "I choose peace and positivity today." },
        { id = 3; text = "My potential is limitless." },
        { id = 4; text = "I am worthy of love and kindness." },
        { id = 5; text = "Every day I grow stronger and more resilient." },
      ];
    };
    affirmations.values().toArray()
  };

  public func addAffirmation(text : Text) : async Affirmation {
    let id = nextAffirmationId;
    nextAffirmationId += 1;
    let a = { id; text };
    affirmations.add(id, a);
    a
  };

  public func removeAffirmation(id : Nat) : async Bool {
    let existed = affirmations.get(id) != null;
    affirmations.remove(id);
    existed
  };

  // =========== User Progress ===========
  public query func getUserProgress(userId : Text) : async UserProgress {
    switch (userProgressMap.get(userId)) {
      case (?p) { p };
      case (null) { { userId; streak = 0; totalCompletions = 0; lastCompletionDate = ""; completedChallengeIds = [] } };
    }
  };

  public func markChallengeComplete(userId : Text, challengeId : Nat) : async UserProgress {
    let existing = switch (userProgressMap.get(userId)) {
      case (?p) { p };
      case (null) { { userId; streak = 0; totalCompletions = 0; lastCompletionDate = ""; completedChallengeIds = [] } };
    };
    let today = Int.toText(Time.now() / 86_400_000_000_000);
    let alreadyDone = existing.completedChallengeIds.find(func(id : Nat) : Bool { id == challengeId });
    let newIds = switch (alreadyDone) {
      case (?_) { existing.completedChallengeIds };
      case (null) { existing.completedChallengeIds.concat([challengeId]) };
    };
    let newStreak = if (existing.lastCompletionDate == today) { existing.streak } else { existing.streak + 1 };
    let newTotal = existing.totalCompletions + (switch (alreadyDone) { case (?_) { 0 }; case (null) { 1 } });
    let updated : UserProgress = {
      userId;
      streak = newStreak;
      totalCompletions = newTotal;
      lastCompletionDate = today;
      completedChallengeIds = newIds;
    };
    userProgressMap.add(userId, updated);
    updated
  };

  public func resetDailyProgress(userId : Text) : async () {
    switch (userProgressMap.get(userId)) {
      case (null) {};
      case (?p) {
        userProgressMap.add(userId, { p with completedChallengeIds = [] });
      };
    }
  };

  // =========== Business Config ===========
  public query func getBusinessConfig() : async ?BusinessConfig {
    businessConfigEntry
  };

  public func saveBusinessConfig(name : Text, persona : Text, greeting : Text) : async BusinessConfig {
    let config = { name; persona; greeting };
    businessConfigEntry := ?config;
    config
  };

  // =========== FAQ Entries ===========
  public query func getFAQEntries() : async [FAQEntry] {
    faqs.values().toArray()
  };

  public func addFAQEntry(question : Text, answer : Text) : async FAQEntry {
    let id = nextFAQId;
    nextFAQId += 1;
    let entry = { id; question; answer };
    faqs.add(id, entry);
    entry
  };

  public func updateFAQEntry(id : Nat, question : Text, answer : Text) : async Bool {
    switch (faqs.get(id)) {
      case (null) { false };
      case (?_) {
        faqs.add(id, { id; question; answer });
        true
      };
    }
  };

  public func removeFAQEntry(id : Nat) : async Bool {
    let existed = faqs.get(id) != null;
    faqs.remove(id);
    existed
  };

  // =========== Chat History ===========
  public query func getChatHistory(userId : Text) : async [ChatMessage] {
    switch (chatHistoryMap.get(userId)) {
      case (?msgs) { msgs };
      case (null) { [] };
    }
  };

  public func addChatMessage(userId : Text, role : Text, content : Text, emotion : ?Text) : async () {
    let msg : ChatMessage = { role; content; timestamp = Time.now(); emotion };
    let existing = switch (chatHistoryMap.get(userId)) {
      case (?msgs) { msgs };
      case (null) { [] };
    };
    let updated = existing.concat([msg]);
    let trimmed = if (updated.size() > 50) {
      updated.sliceToArray(updated.size() - 50 : Int, updated.size())
    } else {
      updated
    };
    chatHistoryMap.add(userId, trimmed);
  };

  // =========== Emotion Detection ===========
  public query func detectEmotion(text : Text) : async EmotionResult {
    let lower = text.toLower();
    let stressWords = ["stress", "overwhelm", "pressure", "burden", "too much", "exhausted"];
    let anxietyWords = ["anxious", "nervous", "worry", "worried", "scared", "fear", "panic", "meeting", "interview"];
    let sadWords = ["sad", "low", "depress", "unhappy", "miserable", "lonely", "hopeless", "down"];
    let confusionWords = ["confused", "lost", "unclear", "unsure", "not sure", "what should"];
    let joyWords = ["happy", "excited", "great", "wonderful", "amazing", "joy", "love", "fantastic"];
    let confidenceWords = ["confident", "ready", "strong", "capable", "motivated"];

    let countMatches = func(words : [Text]) : Nat {
      words.foldLeft<Text, Nat>(0, func(acc, w) {
        if (lower.contains(#text w)) { acc + 20 } else { acc }
      })
    };

    let stressScore = countMatches(stressWords);
    let anxietyScore = countMatches(anxietyWords);
    let sadScore = countMatches(sadWords);
    let confusionScore = countMatches(confusionWords);
    let joyScore = countMatches(joyWords);
    let confidenceScore = countMatches(confidenceWords);

    let cap = func(n : Nat) : Nat { if (n > 100) { 100 } else { n } };

    if (stressScore >= anxietyScore and stressScore >= sadScore and stressScore >= confusionScore and stressScore >= joyScore and stressScore >= confidenceScore and stressScore > 0) {
      { emotion = "stress"; intensity = cap(stressScore); suggestions = ["Try box breathing: inhale 4s, hold 4s, exhale 4s", "Take a 5-minute break", "Write your top 3 priorities", "Stretch for 2 minutes"] }
    } else if (anxietyScore >= sadScore and anxietyScore >= confusionScore and anxietyScore >= joyScore and anxietyScore >= confidenceScore and anxietyScore > 0) {
      { emotion = "anxiety"; intensity = cap(anxietyScore); suggestions = ["Take 3 slow deep breaths right now", "Ground yourself: name 5 things you can see", "You have handled hard things before", "Write your worries down"] }
    } else if (sadScore >= confusionScore and sadScore >= joyScore and sadScore >= confidenceScore and sadScore > 0) {
      { emotion = "sadness"; intensity = cap(sadScore); suggestions = ["Reach out to someone you trust", "Do something small that brings joy", "Allow yourself to feel", "Listen to uplifting music"] }
    } else if (confusionScore >= joyScore and confusionScore >= confidenceScore and confusionScore > 0) {
      { emotion = "confusion"; intensity = cap(confusionScore); suggestions = ["Break the problem into smaller steps", "Write what you know vs what you don't", "Ask for help", "Take a short break"] }
    } else if (joyScore >= confidenceScore and joyScore > 0) {
      { emotion = "joy"; intensity = cap(joyScore); suggestions = ["Share your happiness", "Use this energy for a challenge", "Write what makes you happy", "Celebrate this moment!"] }
    } else if (confidenceScore > 0) {
      { emotion = "confidence"; intensity = cap(confidenceScore); suggestions = ["Channel this into action", "Set a bold goal for today", "Encourage someone else", "Journal about your strength"] }
    } else {
      { emotion = "calm"; intensity = 50; suggestions = ["Maintain this balance", "Practice gratitude", "Check in with a friend", "Take a mindful moment"] }
    }
  };

  // =========== AI Chat via HTTP Outcalls ===========
  public func sendAIMessage(userMessage : Text, mode : Text, language : Text, businessName : Text, businessPersona : Text) : async Text {
    let systemPrompt = if (mode == "business") {
      "You are " # businessName # "\'s AI customer support agent. " # businessPersona # " Respond helpfully and with emotional intelligence. Respond in " # language # "."
    } else {
      "You are MindMate AI, a warm, empathetic AI companion. Respond with compassion and encouragement. Never be robotic. Respond in " # language # "."
    };

    let requestBody = "{\"model\":\"meta-llama/llama-3.3-70b-instruct:free\",\"messages\":[{\"role\":\"system\",\"content\":\"" # systemPrompt # "\"},{\"role\":\"user\",\"content\":\"" # userMessage # "\"}],\"max_tokens\":500}";

    let headers : [HttpOutcalls.Header] = [
      { name = "Content-Type"; value = "application/json" },
      { name = "Authorization"; value = "Bearer sk-or-v1-placeholder" },
    ];

    try {
      let response = await HttpOutcalls.httpPostRequest(
        "https://openrouter.ai/api/v1/chat/completions",
        headers,
        requestBody,
        transform
      );
      let marker = "\"content\":\"";
      let parts = response.split(#text marker).toArray();
      if (parts.size() < 2) {
        "I'm here for you. How can I support you today?"
      } else {
        let afterMarker = parts[1];
        let endParts = afterMarker.split(#text "\"").toArray();
        if (endParts.size() == 0) { "I'm here for you." } else { endParts[0] }
      }
    } catch (_) {
      "I'm here to support you. Could you tell me more about how you're feeling?"
    }
  };

  public query func transform(input : HttpOutcalls.TransformationInput) : async HttpOutcalls.TransformationOutput {
    { input.response with headers = [] }
  };
}
