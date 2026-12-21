# Korean

Apply this file with the main list when the text is Korean. Every main rule still holds. This file gives Korean wording for the main rules that list English words, then adds patterns that only Korean has.

## Korean wording for main rules

3. **Superficial -ing phrases.** In Korean this is a trailing "~하며" or "~함으로써" clause. "~함으로써 안정성을 보장한다", "~하며 사용자 경험을 향상시킨다". Delete the clause, or make the result its own sentence with a fact.
7. **AI vocabulary.** 다양한, 효과적으로, 원활한, 핵심적인, 획기적인, 강력한, 체계적인, 직관적인, 견고한, 극대화, 시너지, 인사이트. Name the specific thing or delete the word. "다양한 기능을 효과적으로 제공한다" becomes "검색과 필터를 제공한다".
8. **Fancy ways to say "is".** "~역할을 한다", "~을 담당한다", "~로서 기능한다", "~라고 할 수 있다", "~인 것이다". Write "~이다", or name what it does. "인증을 담당하는 역할을 한다" becomes "토큰을 검증한다".
20. **Chatbot phrases.** "도움이 되셨길 바랍니다", "궁금한 점이 있으시면 언제든지", "~해 드리겠습니다". Remove.
22. **Sycophantic tone.** "좋은 질문입니다", "정확한 지적입니다", "말씀하신 대로". Remove and answer.
23. **Filler phrases.** "~하는 것이 중요하다", "참고로", "기본적으로", "사실상", "~의 경우", "~에 있어서", "~라는 점에서", "~하는 부분", "~적인 측면에서". Delete, or write what the reader does. "배포의 경우 주의가 필요하다" becomes "배포 전에 마이그레이션을 먼저 돌린다".
24. **Excessive hedging.** "~로 보인다", "~인 것 같다", "~할 수도 있을 것 같다", "~할 가능성이 있다고 판단된다". State the claim, or label it "추정" and say what would confirm it.
26. **Abstract metaphor nouns.** 고도화, 내재화, 가시화, 체계화, 일원화, 선순환, 방향성, 거버넌스, 레버리지. Write the concrete change. "검증 로직 고도화" becomes "검증에 null 검사를 더한다".
29. **Active voice.** Catch "~되어진다", "~하게 되었다", "~에 의해 처리된다", and "~시키다" where "~하다" works. "향상시키다" becomes "높이다". "적용시키다" becomes "적용하다". Name the actor as the subject.
30. **Cut adverbs, or use a stronger verb.** 매우, 굉장히, 상당히, 크게, 효율적으로, 적극적으로, 지속적으로. Give the number or a stronger verb. "성능이 크게 개선됐다" becomes "p95가 820ms에서 310ms로 줄었다".
31. **Prefer the plain word.** 활용하다 becomes 쓰다. 수행하다, 진행하다, and 실시하다 become 하다 or the real verb. 구축하다 becomes 만들다. 기재하다 becomes 적다. 상기 becomes 위. 해당 becomes 그 when it only points back.
33. **Over-compression.** This is the most common Korean tell in agent-written text. It chains nouns with `·`, puts arrows in sentences, drops particles, and ends sentences on a noun ("~함", "~필요", "~완료"). Write whole sentences with particles and a verb. "close 게이트 거부 · owns 밖 수정 금지" becomes "`owns` 밖의 파일을 고치면 close 게이트가 막는다." `·` and arrows may stay in table cells and diagram labels.

## Patterns only Korean has

- **K1. Translationese (번역체).** Sentence frames copied from English. "~에 대한 처리를 수행한다" becomes "~를 처리한다". "~를 통해 ~하는 것을 허용한다" becomes "~로 ~할 수 있다". "~와 관련된 이슈가 존재한다" becomes "~ 이슈가 있다". "회의를 가지다" becomes "회의하다".
- **K2. Nominalization (명사화).** Noun stacks built with -화, -성, -적, "~의 수행", and "~이 이루어진다". Make the actor the subject and the action a verb. "승인 처리의 실패 발생 시 대사 프로세스 수행이 이루어진다" becomes "승인이 실패하면 대사 배치가 그 건을 다시 확인한다".
- **K3. A gloss on every use.** "검증(validation)" and "멱등성(idempotency)" repeated through a document. Write the name the code uses. Add a gloss once, at first use, and only when the reader may not know the term.
- **K4. Mixed sentence endings.** "~한다" and "~합니다" in one document. Pick one ending per document and keep it.
